import { useEffect, useState } from "react";
import { interviewApi } from "../../api/interview.api.js";
import { PageHeader, Loader, Empty } from "../../components/ui/Primitives.jsx";
import { formatDate } from "../../utils/format.js";

export default function Interviews() {
  const [data, setData] = useState(null);
  useEffect(() => { interviewApi.list().then(setData); }, []);
  if (!data) return <Loader />;
  if (!data.items.length) return <Empty icon="event" title="No interviews scheduled" />;
  return (
    <>
      <PageHeader title="Interviews" subtitle="Upcoming and recent rounds." />
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead><tr><th className="th">Candidate</th><th className="th">Role</th><th className="th">Round</th><th className="th">Time</th><th className="th">Mode</th><th className="th">Status</th></tr></thead>
          <tbody>
            {data.items.map((i) => (
              <tr key={i._id}>
                <td className="td">
                  <div className="flex items-center gap-2">
                    <img src={i.candidate?.avatar} className="h-7 w-7 rounded-full bg-slate-100" alt="" />
                    <span className="font-medium">{i.candidate?.fullName}</span>
                  </div>
                </td>
                <td className="td">{i.job?.title}</td>
                <td className="td">{i.round}</td>
                <td className="td">{formatDate(i.scheduledAt)}</td>
                <td className="td capitalize">{i.mode}</td>
                <td className="td"><span className={`badge-${i.status === "completed" ? "green" : i.status === "cancelled" ? "red" : "amber"} capitalize`}>{i.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
