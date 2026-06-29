import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-slate50">
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <span className="badge-blue">✦ Powered by Gemini AI</span>
        <h1 className="mt-6 text-5xl md:text-6xl font-bold tracking-tight text-slate-900">
          Hire faster with <span className="text-primary">intelligence</span>.
        </h1>
        <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
          HireFlow AI is the enterprise applicant tracking system that ranks resumes, schedules interviews and surfaces the best talent — automatically.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to="/register" className="btn-primary">Start free trial</Link>
          <Link to="/careers" className="btn-secondary">Explore careers</Link>
        </div>
        <div className="mt-16 rounded-2xl bg-white border border-slate-200 shadow-soft p-3 max-w-5xl mx-auto">
          <img alt="" src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&auto=format&fit=crop&q=70" className="rounded-xl w-full h-auto" />
        </div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight text-center">Everything talent teams need</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            { i: "auto_awesome", t: "AI Resume Analysis", d: "Score every resume against the JD in seconds." },
            { i: "view_kanban", t: "Visual Pipeline", d: "Drag-and-drop kanban across hiring stages." },
            { i: "event", t: "Smart Scheduling", d: "Coordinate interviewers and candidates without back-and-forth." },
            { i: "insights", t: "Hiring Insights", d: "Funnel, time-to-hire, source breakdown — out of the box." },
            { i: "smart_toy", t: "Recruiter Copilot", d: "Ask anything — draft outreach, JDs, evals." },
            { i: "shield_person", t: "Role-Based Access", d: "Admin, Recruiter, Interviewer, Candidate." },
          ].map((f) => (
            <div key={f.t} className="card p-6">
              <span className="material-symbols-outlined text-primary text-3xl">{f.i}</span>
              <div className="mt-3 font-semibold text-slate-900">{f.t}</div>
              <p className="text-sm text-slate-600 mt-1">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold">Built for fast-growing teams</h2>
        <p className="text-slate-600 mt-2">From 10-person startups to enterprises with thousands of recruiters.</p>
        <Link to="/register" className="btn-primary mt-8 inline-flex">Start free trial</Link>
      </section>
    </div>
  );
}
