export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, delta, icon }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="label">{label}</span>
        {icon && <span className="material-symbols-outlined text-primary">{icon}</span>}
      </div>
      <div className="mt-2 text-3xl font-semibold text-slate-900">{value}</div>
      {delta != null && (
        <div className={`text-xs mt-1 ${delta >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
          {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)}% vs last period
        </div>
      )}
    </div>
  );
}

export function Empty({ icon = "inbox", title = "Nothing here yet", hint }) {
  return (
    <div className="text-center py-16 text-slate-500">
      <span className="material-symbols-outlined text-5xl text-slate-300">{icon}</span>
      <div className="mt-3 font-medium text-slate-700">{title}</div>
      {hint && <div className="text-sm mt-1">{hint}</div>}
    </div>
  );
}

export function Loader({ label = "Loading…" }) {
  return <div className="p-10 text-slate-400 text-sm">{label}</div>;
}
