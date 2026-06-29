import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { jobsApi } from "../../api/jobs.api.js";
import { formatCurrency } from "../../utils/format.js";

export default function JobPublic() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  useEffect(() => { jobsApi.get(id).then(setJob); }, [id]);
  if (!job) return <div className="p-10 text-slate-500">Loading…</div>;
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold">{job.title}</h1>
      <p className="text-slate-500 mt-1">{job.company?.name} · {job.location} · {job.workType}</p>
      <p className="text-slate-700 mt-2">{formatCurrency(job.salaryMin)} – {formatCurrency(job.salaryMax)} {job.salaryCurrency}</p>
      <div className="mt-6 card p-6">
        <p className="whitespace-pre-wrap text-slate-700">{job.description}</p>
        <h3 className="mt-6 font-semibold">Responsibilities</h3>
        <ul className="list-disc pl-5 mt-2 text-slate-700 text-sm space-y-1">{job.responsibilities?.map((r,i) => <li key={i}>{r}</li>)}</ul>
        <h3 className="mt-6 font-semibold">Requirements</h3>
        <ul className="list-disc pl-5 mt-2 text-slate-700 text-sm space-y-1">{job.requirements?.map((r,i) => <li key={i}>{r}</li>)}</ul>
        <h3 className="mt-6 font-semibold">Skills</h3>
        <div className="mt-2 flex flex-wrap gap-2">{job.skills?.map((s) => <span key={s} className="badge-slate">{s}</span>)}</div>
        <button className="btn-primary mt-8">Apply now</button>
      </div>
    </div>
  );
}
