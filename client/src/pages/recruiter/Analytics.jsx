import { useEffect, useState } from "react";
import { analyticsApi } from "../../api/analytics.api.js";
import { PageHeader, Loader, StatCard } from "../../components/ui/Primitives.jsx";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, CartesianGrid } from "recharts";

const COLORS = ["#2563eb", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function Analytics() {
  const [funnel, setFunnel] = useState([]);
  const [tth, setTth] = useState(null);
  const [sources, setSources] = useState([]);
  useEffect(() => {
    analyticsApi.funnel().then((d) => setFunnel(d.funnel || []));
    analyticsApi.timeToHire().then(setTth);
    analyticsApi.sources().then((d) => setSources(d.items || []));
  }, []);
  return (
    <>
      <PageHeader title="Analytics" subtitle="Hiring funnel, time-to-hire and sources." />
      <div className="grid md:grid-cols-3 gap-4">
        <StatCard label="Avg Time-to-Hire" value={tth ? `${Math.round(tth.avg || 0)}d` : "—"} icon="schedule" />
        <StatCard label="Total Hired" value={tth?.count ?? 0} icon="check_circle" />
        <StatCard label="Sources" value={sources.length} icon="hub" />
      </div>
      <div className="grid lg:grid-cols-2 gap-4 mt-6">
        <div className="card p-5">
          <div className="font-semibold mb-3">Hiring funnel</div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={funnel.map((f) => ({ stage: f._id, count: f.count }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="stage" tick={{ fontSize: 12 }} /><YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <div className="font-semibold mb-3">Candidate sources</div>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={sources.map((s) => ({ name: s._id || "unknown", value: s.count }))} dataKey="value" outerRadius={100} label>
                  {sources.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
