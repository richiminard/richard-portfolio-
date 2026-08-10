# Richard Portfolio — React + Chat

This branch converts the single-page HTML site into a Vite + React app and adds a simple AI chat widget backed by a Python FastAPI proxy to OpenAI.

How to run locally (frontend)

1. Checkout the branch:
   git checkout copilot/reactify-site
2. Install dependencies:
   npm install
3. Create a .env file at the project root with the following variables for the backend (see server/README):
   OPENAI_API_KEY=sk_...
   (optional) WEBHOOK_URL=https://your-webhook.example/endpoint
4. Run the frontend dev server:
   npm run dev

How to run the backend (Python FastAPI)

1. Change to the server directory:
   cd server
2. Create a virtualenv and install requirements:
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
3. Set environment variables (example):
   export OPENAI_API_KEY=sk_...
   export ALLOWED_ORIGINS=http://localhost:5173
4. Run the server:
   uvicorn main:app --reload --port 8000

By default the frontend will call /api/chat relative to its origin. In dev mode you may need to proxy calls or run both servers and set ALLOWED_ORIGINS to allow the frontend origin.

Security
- Do NOT commit your OPENAI_API_KEY. Use environment variables.
- WEBHOOK_URL (optional) will be POSTed with lead payloads if provided.

Next steps I recommend
- Add CI and a production deploy target (Vercel, Render, Fly) and configure environment variables there.
- Migrate to TypeScript if you prefer stronger types.
- Add persistent lead storage (Google Sheet, Airtable, or DB) if you want to keep leads.
