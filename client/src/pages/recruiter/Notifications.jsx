import { useNotifications } from "../../contexts/NotificationContext.jsx";
import { PageHeader, Empty } from "../../components/ui/Primitives.jsx";
import { timeAgo } from "../../utils/format.js";

export default function Notifications() {
  const { items, markRead, markAllRead } = useNotifications();
  return (
    <>
      <PageHeader title="Notifications" actions={
        <button onClick={markAllRead} className="btn-secondary">Mark all read</button>
      } />
      {!items.length ? <Empty icon="notifications" title="You're all caught up" /> : (
        <div className="card divide-y divide-slate-100">
          {items.map((n) => (
            <button key={n._id} onClick={() => markRead(n._id)} className={`w-full text-left p-4 hover:bg-slate-50 ${!n.read ? "bg-blue-50/40" : ""}`}>
              <div className="font-medium text-slate-900">{n.title}</div>
              <div className="text-sm text-slate-600">{n.message}</div>
              <div className="text-xs text-slate-400 mt-1">{timeAgo(n.createdAt)}</div>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
