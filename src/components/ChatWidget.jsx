import React, { useState } from 'react';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'assistant', text: "Hi — I'm Richard's assistant. How can I help with your book, website, or trailer?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: userMsg }] })
      });
      const data = await res.json();
      const reply = data.reply || 'Sorry, something went wrong.';
      setMessages(prev => [...prev, { from: 'assistant', text: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { from: 'assistant', text: 'Error: could not reach assistant.' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className={`chat-button`} onClick={()=>setOpen(v=>!v)} style={{position:'fixed',right:20,bottom:20,zIndex:200}}>
        {open ? '✕' : '💬'}
      </div>
      {open && (
        <div className="chat-window" style={{position:'fixed',right:20,bottom:80,width:340,maxHeight:'60vh',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:8,padding:12,zIndex:200,display:'flex',flexDirection:'column'}}>
          <div style={{fontWeight:700,marginBottom:8}}>Richard's Assistant</div>
          <div style={{flex:1,overflowY:'auto',paddingBottom:8}}>
            {messages.map((m,i)=>(
              <div key={i} style={{marginBottom:8,textAlign: m.from==='user' ? 'right' : 'left'}}>
                <div style={{display:'inline-block',background: m.from==='user' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',padding:'8px 10px',borderRadius:6}}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div style={{display:'flex',gap:8}}>
            <input value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter') sendMessage(); }} style={{flex:1,padding:8,borderRadius:6,border:'1px solid var(--border)',background:'var(--surface-2)',color:'var(--text)'}} />
            <button onClick={sendMessage} className="todo-add" disabled={loading}>{loading ? '...' : 'Send'}</button>
          </div>
        </div>
      )}
    </div>
  );
}
