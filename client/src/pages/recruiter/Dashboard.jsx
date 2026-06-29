import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { dashboardApi } from "../../api/dashboard.api.js";
import { PageHeader, StatCard, Loader } from "../../components/ui/Primitives.jsx";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from "recharts";
import { timeAgo } from "../../utils/format.js";

const STAGE_LABELS = { applied: "Applied", screening: "Screening", interview: "Interview", offer: "Offer", hired: "Hired", rejected: "Rejected" };

export default function Dashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { dashboardApi.summary().then(setData).catch(() => setData({})); }, []);
  if (!data) return <Loader />;
  const { kpis = {}, funnel = [], trend = [], recentApplications = [] } = data;

  return (
    <>
      <PageHeader
        title="Recruiter Dashboard"
        subtitle="Your pipeline at a glance."
        actions={<Link to="/app/jobs/new" className="btn-primary"><span className="material-symbols-outlined">add</span>New job</Link>}
      />
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Open Jobs" value={kpis.openJobs ?? 0} icon="work" />
        <StatCard label="Candidates" value={kpis.totalCandidates ?? 0} icon="groups" />
        <StatCard label="Active Apps" value={kpis.activeApps ?? 0} icon="trending_up" />
        <StatCard label="Interviews / 7d" value={kpis.interviewsThisWeek ?? 0} icon="event" />
        <StatCard label="Offers Sent" value={kpis.offersOut ?? 0} icon="description" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-6">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold">Applications · last 30 days</div>
            <span className="badge-blue">Trend</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={trend.map((t) => ({ date: t._id.slice(5), count: t.count }))}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#2563eb" fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <div className="font-semibold mb-3">Hiring funnel</div>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={funnel.map((f) => ({ stage: STAGE_LABELS[f._id] || f._id, count: f.count }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="stage" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <div className="px-5 py-4 border-b border-slate-100 font-semibold">Recent applications</div>
        <table className="w-full">
          <thead><tr><th className="th">Candidate</th><th className="th">Role</th><th className="th">Stage</th><th className="th">Applied</th></tr></thead>
          <tbody>
            {recentApplications.map((a) => (
              <tr key={a._id}>
                <td className="td">
                  <Link to={`/app/candidates/${a.candidate?._id}`} className="flex items-center gap-3">
                    <img src={a.candidate?.avatar} className="h-8 w-8 rounded-full bg-slate-100" alt="" />
                    <div>
                      <div className="font-medium text-slate-900">{a.candidate?.fullName}</div>
                      <div className="text-xs text-slate-500">{a.candidate?.currentTitle}</div>
                    </div>
                  </Link>
                </td>
                <td className="td">{a.job?.title}</td>
                <td className="td"><span className="badge-blue capitalize">{a.stage}</span></td>
                <td className="td text-slate-500">{timeAgo(a.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
