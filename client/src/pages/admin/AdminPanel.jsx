import { useEffect, useState } from "react";
import { settingsApi } from "../../api/settings.api.js";
import { PageHeader, Loader } from "../../components/ui/Primitives.jsx";
import { formatDate, timeAgo } from "../../utils/format.js";

export default function AdminPanel() {
  const [users, setUsers] = useState(null);
  const [activity, setActivity] = useState(null);
  const [audit, setAudit] = useState(null);
  useEffect(() => {
    settingsApi.admin.users().then((d) => setUsers(d.items));
    settingsApi.admin.activity().then((d) => setActivity(d.items));
    settingsApi.admin.audit().then((d) => setAudit(d.items));
  }, []);

  return (
    <>
      <PageHeader title="Admin panel" subtitle="Users, activity and audit logs." />
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title={`Users (${users?.length ?? 0})`}>
          {!users ? <Loader /> : users.slice(0, 12).map((u) => (
            <div key={u._id} className="py-2 flex items-center gap-3 text-sm">
              <img src={u.avatar || `https://api.dicebear.com/9.x/initials/svg?seed=${u.name}`} className="h-7 w-7 rounded-full" alt="" />
              <div className="flex-1"><div className="font-medium">{u.name}</div><div className="text-xs text-slate-500">{u.email}</div></div>
              <span className="badge-slate capitalize">{u.role}</span>
            </div>
          ))}
        </Panel>
        <Panel title="Activity">
          {!activity ? <Loader /> : activity.slice(0, 20).map((a) => (
            <div key={a._id} className="py-2 text-sm">
              <div><span className="font-medium">{a.actor?.name || "System"}</span> · {a.action}</div>
              <div className="text-xs text-slate-500">{timeAgo(a.createdAt)} · {a.entity}</div>
            </div>
          ))}
        </Panel>
        <Panel title="Audit logs">
          {!audit ? <Loader /> : audit.slice(0, 20).map((a) => (
            <div key={a._id} className="py-2 text-sm">
              <div>{a.action} on {a.entity}</div>
              <div className="text-xs text-slate-500">{formatDate(a.createdAt)} · by {a.actor?.name}</div>
            </div>
          ))}
        </Panel>
      </div>
    </>
  );
}
function Panel({ title, children }) {
  return (
    <div className="card p-5">
      <div className="font-semibold mb-2">{title}</div>
      <div className="divide-y divide-slate-100">{children}</div>
    </div>
  );
}
