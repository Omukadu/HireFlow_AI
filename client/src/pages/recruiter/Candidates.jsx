import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { candidatesApi } from "../../api/candidate.api.js";
import { PageHeader, Loader, Empty } from "../../components/ui/Primitives.jsx";
import { formatCurrency, timeAgo } from "../../utils/format.js";

export default function Candidates() {
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState({
    q: "", skills: "", location: "", currentCompany: "",
    minExperience: "", maxExperience: "", minSalary: "", maxSalary: "", noticePeriod: "",
  });

  useEffect(() => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ""));
    candidatesApi.list(params).then(setData);
  }, [filters]);

  const upd = (k) => (e) => setFilters((f) => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <PageHeader title="Candidates" subtitle="Search, filter and rank talent." />
      <div className="grid lg:grid-cols-4 gap-6">
        <aside className="card p-5 lg:sticky lg:top-4 self-start space-y-3">
          <h3 className="font-semibold">Advanced search</h3>
          <input className="input" placeholder="Keyword" value={filters.q} onChange={upd("q")} />
          <input className="input" placeholder="Skills (comma)" value={filters.skills} onChange={upd("skills")} />
          <input className="input" placeholder="Location" value={filters.location} onChange={upd("location")} />
          <input className="input" placeholder="Current company" value={filters.currentCompany} onChange={upd("currentCompany")} />
          <div className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="Min exp" type="number" value={filters.minExperience} onChange={upd("minExperience")} />
            <input className="input" placeholder="Max exp" type="number" value={filters.maxExperience} onChange={upd("maxExperience")} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="Min salary" type="number" value={filters.minSalary} onChange={upd("minSalary")} />
            <input className="input" placeholder="Max salary" type="number" value={filters.maxSalary} onChange={upd("maxSalary")} />
          </div>
          <input className="input" placeholder="Max notice (days)" type="number" value={filters.noticePeriod} onChange={upd("noticePeriod")} />
        </aside>
        <div className="lg:col-span-3">
          {!data ? <Loader /> : !data.items.length ? <Empty icon="groups" title="No candidates match" /> : (
            <div className="card overflow-hidden">
              <table className="w-full">
                <thead><tr>
                  <th className="th">Candidate</th><th className="th">Title</th><th className="th">Location</th>
                  <th className="th">Exp</th><th className="th">Expected</th><th className="th">AI Score</th><th className="th">Added</th>
                </tr></thead>
                <tbody>
                  {data.items.map((c) => (
                    <tr key={c._id} className="hover:bg-slate-50">
                      <td className="td">
                        <Link to={`/app/candidates/${c._id}`} className="flex items-center gap-3">
                          <img src={c.avatar} className="h-8 w-8 rounded-full bg-slate-100" alt="" />
                          <div>
                            <div className="font-medium text-slate-900">{c.fullName}</div>
                            <div className="text-xs text-slate-500">{c.currentCompany}</div>
                          </div>
                        </Link>
                      </td>
                      <td className="td">{c.currentTitle}</td>
                      <td className="td">{c.location}</td>
                      <td className="td">{c.experienceYears}y</td>
                      <td className="td">{formatCurrency(c.expectedSalary)}</td>
                      <td className="td"><span className="badge-blue">{c.aiScore}</span></td>
                      <td className="td text-slate-500">{timeAgo(c.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
