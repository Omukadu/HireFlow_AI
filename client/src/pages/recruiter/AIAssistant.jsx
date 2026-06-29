import { useState } from "react";
import { aiApi } from "../../api/ai.api.js";
import { PageHeader } from "../../components/ui/Primitives.jsx";

export default function AIAssistant() {
  const [messages, setMessages] = useState([{ role: "ai", text: "Hi! I'm your hiring copilot. Ask me anything." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages((m) => [...m, userMsg]); setInput(""); setLoading(true);
    try {
      const out = await aiApi.assistant({ message: userMsg.text, context: {} });
      setMessages((m) => [...m, { role: "ai", text: out.reply, actions: out.suggestedActions || [] }]);
    } finally { setLoading(false); }
  };

  return (
    <>
      <PageHeader title="AI Recruiter Assistant" subtitle="Draft JDs, outreach, evaluations and more." />
      <div className="card p-5 flex flex-col h-[70vh]">
        <div className="flex-1 overflow-auto space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`max-w-2xl ${m.role === "user" ? "ml-auto" : ""}`}>
              <div className={`rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-primary text-white" : "bg-slate-100 text-slate-900"}`}>
                {m.text}
              </div>
              {m.actions?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {m.actions.map((a, j) => <span key={j} className="badge-blue">{a}</span>)}
                </div>
              )}
            </div>
          ))}
          {loading && <div className="text-sm text-slate-400">Thinking…</div>}
        </div>
        <div className="mt-3 flex gap-2">
          <input className="input" placeholder="Ask anything…" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
          <button className="btn-primary" onClick={send}>Send</button>
        </div>
      </div>
    </>
  );
}
