import { useEffect, useState } from "react";
import { aiApi } from "../../api/ai.api.js";
import { candidatesApi } from "../../api/candidate.api.js";
import { jobsApi } from "../../api/jobs.api.js";
import { PageHeader } from "../../components/ui/Primitives.jsx";

export default function ResumeAnalysis() {
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [candidateId, setCandidateId] = useState("");
  const [jobId, setJobId] = useState("");
  const [out, setOut] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    candidatesApi.list({ limit: 100 }).then((d) => setCandidates(d.items));
    jobsApi.list({ limit: 100 }).then((d) => setJobs(d.items));
  }, []);

  const run = async () => {
    if (!candidateId) return;
    setLoading(true);
    try { setOut(await aiApi.analyzeResume({ candidateId, jobId: jobId || undefined })); }
    finally { setLoading(false); }
  };

  return (
    <>
      <PageHeader title="AI Resume Analysis" subtitle="Match resumes against job descriptions with Gemini." />
      <div className="card p-5 grid md:grid-cols-3 gap-3">
        <select className="input" value={candidateId} onChange={(e) => setCandidateId(e.target.value)}>
          <option value="">Select candidate</option>
          {candidates.map((c) => <option key={c._id} value={c._id}>{c.fullName} — {c.currentTitle}</option>)}
        </select>
        <select className="input" value={jobId} onChange={(e) => setJobId(e.target.value)}>
          <option value="">No job (general)</option>
          {jobs.map((j) => <option key={j._id} value={j._id}>{j.title}</option>)}
        </select>
        <button className="btn-primary" onClick={run} disabled={loading || !candidateId}><span className="material-symbols-outlined">auto_awesome</span>{loading ? "Analyzing…" : "Analyze"}</button>
      </div>

      {out && (
        <div className="grid lg:grid-cols-3 gap-4 mt-6">
          <Score label="Match" value={out.matchScore} />
          <Score label="ATS" value={out.atsScore} />
          <div className="card p-5">
            <div className="label">Verdict</div>
            <div className="text-2xl font-semibold capitalize mt-2">{out.fitVerdict}</div>
            <p className="text-sm text-slate-600 mt-2">{out.recommendation}</p>
          </div>
          <div className="card p-5 lg:col-span-3">
            <p className="text-slate-700">{out.summary}</p>
            <div className="grid md:grid-cols-2 gap-4 mt-4 text-sm">
              <List title="Strengths" items={out.strengths} />
              <List title="Gaps" items={out.weaknesses} />
              <List title="Detected skills" items={out.skillsDetected} />
              <List title="Missing skills" items={out.missingSkills} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Score({ label, value = 0 }) {
  return (
    <div className="card p-5">
      <div className="label">{label}</div>
      <div className="mt-3 flex items-end gap-2">
        <div className="text-5xl font-semibold text-primary">{value}</div>
        <div className="text-slate-500 mb-2">/100</div>
      </div>
      <div className="mt-3 h-2 bg-slate-100 rounded-full"><div className="h-full bg-primary rounded-full" style={{ width: `${value}%` }} /></div>
    </div>
  );
}
function List({ title, items = [] }) {
  return (
    <div>
      <div className="label mb-1">{title}</div>
      {items.length ? <ul className="list-disc pl-5 space-y-1 text-slate-700">{items.map((s, i) => <li key={i}>{s}</li>)}</ul> : <p className="text-slate-400">—</p>}
    </div>
  );
}
