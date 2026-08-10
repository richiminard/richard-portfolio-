from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import httpx

OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
OPENAI_MODEL = os.getenv('OPENAI_MODEL', 'gpt-3.5-turbo')
WEBHOOK_URL = os.getenv('WEBHOOK_URL')
ALLOWED_ORIGINS = os.getenv('ALLOWED_ORIGINS', 'http://localhost:5173')

if not OPENAI_API_KEY:
    print("WARNING: OPENAI_API_KEY is not set. The API will fail until you set it.")

app = FastAPI()

origins = [o.strip() for o in ALLOWED_ORIGINS.split(',') if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins or ['http://localhost:5173'],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SYSTEM_PROMPT = (
    "You are Richard Ayomide Eyenla's web & book-marketing assistant. "
    "Answer visitor questions about web design, book covers, and trailers. "
    "When asked for pricing or quotes, provide ranges and invite the user to share project details. "
    "If the user wants a quote, ask for name, email, book title, and a short description. "
    "Be friendly and concise."
)

OPENAI_URL = "https://api.openai.com/v1/chat/completions"

@app.post('/api/chat')
async def chat(request: Request):
    payload = await request.json()
    messages = payload.get('messages')
    lead = payload.get('lead')

    if not messages:
        raise HTTPException(status_code=400, detail="messages required")

    # Prepend system prompt
    all_messages = [{'role': 'system', 'content': SYSTEM_PROMPT}] + messages

    headers = {
        'Authorization': f'Bearer {OPENAI_API_KEY}',
        'Content-Type': 'application/json'
    }
    body = {
        'model': OPENAI_MODEL,
        'messages': all_messages,
        'max_tokens': 500,
        'temperature': 0.7
    }

    async with httpx.AsyncClient() as client:
        resp = await client.post(OPENAI_URL, headers=headers, json=body, timeout=30.0)
        if resp.status_code != 200:
            raise HTTPException(status_code=502, detail='OpenAI API error')
        data = resp.json()
        # Extract assistant reply
        try:
            reply = data['choices'][0]['message']['content']
        except Exception:
            reply = 'Sorry — the assistant did not return an answer.'

    # If lead info present and webhook configured, POST to webhook
    if lead and WEBHOOK_URL:
        try:
            async with httpx.AsyncClient() as client:
                await client.post(WEBHOOK_URL, json={'lead': lead}, timeout=10.0)
        except Exception as e:
            # Log but do not fail the primary response
            print('Failed to post webhook:', e)

    return {'reply': reply}
