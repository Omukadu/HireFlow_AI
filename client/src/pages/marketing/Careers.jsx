import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jobsApi } from "../../api/jobs.api.js";
import { formatCurrency } from "../../utils/format.js";

export default function Careers() {
  const [jobs, setJobs] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => { jobsApi.list({ status: "open" }).then((d) => setJobs(d.items || [])); }, []);
  const filtered = jobs.filter((j) => !q || j.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold">Open roles</h1>
      <p className="text-slate-600 mt-2">Join the future of hiring.</p>
      <input className="input mt-6 max-w-md" placeholder="Search roles…" value={q} onChange={(e) => setQ(e.target.value)} />

      <div className="mt-8 grid gap-3">
        {filtered.map((j) => (
          <Link to={`/careers/${j._id}`} key={j._id} className="card p-5 flex items-center justify-between hover:shadow-soft transition">
            <div>
              <div className="font-semibold text-slate-900">{j.title}</div>
              <div className="text-sm text-slate-500 mt-1">{j.company?.name} · {j.location} · {j.workType}</div>
            </div>
            <div className="text-sm text-slate-600">{formatCurrency(j.salaryMin)} – {formatCurrency(j.salaryMax)}</div>
          </Link>
        ))}
        {!filtered.length && <p className="text-slate-500">No matching roles.</p>}
      </div>
    </div>
  );
}
