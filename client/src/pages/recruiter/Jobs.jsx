import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jobsApi } from "../../api/jobs.api.js";
import { PageHeader, Loader, Empty } from "../../components/ui/Primitives.jsx";
import { formatCurrency, formatDate } from "../../utils/format.js";

export default function Jobs() {
  const [data, setData] = useState(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const fetchData = () => jobsApi.list({ q, status }).then(setData);
  useEffect(() => { fetchData(); }, [q, status]);

  return (
    <>
      <PageHeader
        title="Jobs"
        subtitle="Manage your open roles."
        actions={<Link to="/app/jobs/new" className="btn-primary"><span className="material-symbols-outlined">add</span>New job</Link>}
      />
      <div className="card p-4 flex gap-3 items-center mb-4">
        <input className="input flex-1" placeholder="Search jobs…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input max-w-[180px]" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="paused">Paused</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        {!data ? <Loader /> : !data.items.length ? <Empty icon="work" title="No jobs yet" hint="Create your first job to start hiring." /> : (
          <table className="w-full">
            <thead><tr>
              <th className="th">Title</th><th className="th">Department</th><th className="th">Location</th>
              <th className="th">Salary</th><th className="th">Applicants</th><th className="th">Status</th><th className="th">Posted</th>
            </tr></thead>
            <tbody>
              {data.items.map((j) => (
                <tr key={j._id} className="hover:bg-slate-50">
                  <td className="td">
                    <Link to={`/app/jobs/${j._id}`} className="font-medium text-slate-900">{j.title}</Link>
                    <div className="text-xs text-slate-500">{j.company?.name}</div>
                  </td>
                  <td className="td">{j.department?.name || "—"}</td>
                  <td className="td">{j.location} · <span className="capitalize">{j.workType}</span></td>
                  <td className="td">{formatCurrency(j.salaryMin)} – {formatCurrency(j.salaryMax)}</td>
                  <td className="td">{j.applicantsCount}</td>
                  <td className="td"><span className={`badge-${j.status === "open" ? "green" : j.status === "paused" ? "amber" : "slate"}`}>{j.status}</span></td>
                  <td className="td text-slate-500">{formatDate(j.publishedAt || j.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
