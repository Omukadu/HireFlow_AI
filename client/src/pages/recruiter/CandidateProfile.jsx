import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { candidatesApi } from "../../api/candidate.api.js";
import { aiApi } from "../../api/ai.api.js";
import { settingsApi } from "../../api/settings.api.js";
import { PageHeader, Loader } from "../../components/ui/Primitives.jsx";
import { formatCurrency, formatDate, timeAgo } from "../../utils/format.js";

export default function CandidateProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const load = () => Promise.all([
    candidatesApi.get(id).then(setData),
    settingsApi.notes(id).then((d) => setNotes(d.items || [])),
  ]);

  useEffect(() => { load(); }, [id]);

  if (!data) return <Loader />;
  const c = data.candidate;

  const addNote = async () => {
    if (!note.trim()) return;
    await settingsApi.createNote({ candidate: id, body: note });
    setNote("");
    settingsApi.notes(id).then((d) => setNotes(d.items || []));
  };

  const analyze = async () => {
    setAnalyzing(true);
    try {
      const out = await aiApi.analyzeResume({ candidateId: id });
      setAnalysis(out);
      load();
    } finally { setAnalyzing(false); }
  };

  const uploadResume = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await candidatesApi.uploadResume(id, file);
    load();
  };

  return (
    <>
      <PageHeader title={c.fullName} subtitle={`${c.currentTitle || ""} · ${c.location || ""}`} actions={
        <>
          <button onClick={() => candidatesApi.toggleBookmark(id).then(load)} className="btn-secondary"><span className="material-symbols-outlined">bookmark</span>Bookmark</button>
          <button onClick={analyze} className="btn-primary" disabled={analyzing}><span className="material-symbols-outlined">auto_awesome</span>{analyzing ? "Analyzing…" : "Analyze with AI"}</button>
        </>
      } />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <img src={c.avatar} className="h-20 w-20 rounded-full bg-slate-100" alt="" />
          <h2 className="mt-3 text-lg font-semibold">{c.fullName}</h2>
          <p className="text-sm text-slate-500">{c.currentTitle} @ {c.currentCompany}</p>
          <dl className="mt-4 text-sm space-y-2">
            <Row k="Email" v={c.email} />
            <Row k="Phone" v={c.phone} />
            <Row k="Location" v={c.location} />
            <Row k="Experience" v={`${c.experienceYears} years`} />
            <Row k="Expected" v={formatCurrency(c.expectedSalary)} />
            <Row k="Notice" v={`${c.noticePeriodDays} days`} />
            <Row k="Source" v={c.source} />
          </dl>
          <div className="mt-5">
            <div className="label mb-2">Skills</div>
            <div className="flex flex-wrap gap-1">{c.skills?.map((s) => <span key={s} className="badge-slate">{s}</span>)}</div>
          </div>
          <div className="mt-5">
            <div className="label mb-2">Resume</div>
            {c.resumeUrl ? <a href={c.resumeUrl} target="_blank" rel="noreferrer" className="text-primary text-sm">View resume ↗</a> : <p className="text-xs text-slate-500">No resume uploaded.</p>}
            <input type="file" onChange={uploadResume} accept="application/pdf" className="mt-2 text-xs" />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold">AI Insight</h3>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <Stat label="AI Score" value={c.aiScore} />
              <Stat label="ATS Score" value={c.atsScore} />
            </div>
            <p className="mt-3 text-sm text-slate-600">{c.summary}</p>
            {analysis && (
              <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
                <div><div className="label mb-1">Strengths</div><ul className="list-disc pl-5 space-y-1 text-slate-700">{analysis.strengths?.map((s,i) => <li key={i}>{s}</li>)}</ul></div>
                <div><div className="label mb-1">Gaps</div><ul className="list-disc pl-5 space-y-1 text-slate-700">{analysis.weaknesses?.map((s,i) => <li key={i}>{s}</li>)}</ul></div>
              </div>
            )}
          </div>

          <div className="card p-6">
            <h3 className="font-semibold mb-3">Applications</h3>
            <div className="divide-y divide-slate-100">
              {data.applications.map((a) => (
                <div key={a._id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">{a.job?.title}</div>
                    <div className="text-xs text-slate-500">Applied {timeAgo(a.createdAt)}</div>
                  </div>
                  <span className="badge-blue capitalize">{a.stage}</span>
                </div>
              ))}
              {!data.applications.length && <p className="text-sm text-slate-500">No applications yet.</p>}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold mb-3">Recruiter notes</h3>
            <div className="space-y-3">
              {notes.map((n) => (
                <div key={n._id} className="text-sm">
                  <div className="font-medium">{n.author?.name} <span className="text-slate-400 text-xs">· {formatDate(n.createdAt)}</span></div>
                  <p className="text-slate-700">{n.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input className="input" placeholder="Add a note…" value={note} onChange={(e) => setNote(e.target.value)} />
              <button className="btn-primary" onClick={addNote}>Post</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ k, v }) { return <div className="flex justify-between"><dt className="text-slate-500">{k}</dt><dd>{v || "—"}</dd></div>; }
function Stat({ label, value }) {
  return <div className="rounded-xl bg-slate-50 p-3"><div className="text-xs text-slate-500">{label}</div><div className="text-2xl font-semibold mt-1">{value || 0}</div></div>;
}
