import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNotifications } from "../contexts/NotificationContext.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";

const nav = [
  { to: "/app", label: "Dashboard", icon: "dashboard", end: true },
  { to: "/app/jobs", label: "Jobs", icon: "work" },
  { to: "/app/candidates", label: "Candidates", icon: "groups" },
  { to: "/app/pipeline", label: "Pipeline", icon: "view_kanban" },
  { to: "/app/interviews", label: "Interviews", icon: "event" },
  { to: "/app/offers", label: "Offers", icon: "description" },
  { to: "/app/resume-analysis", label: "Resume AI", icon: "auto_awesome" },
  { to: "/app/ai-assistant", label: "AI Assistant", icon: "smart_toy" },
  { to: "/app/talent-pool", label: "Talent Pool", icon: "star" },
  { to: "/app/analytics", label: "Analytics", icon: "insights" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const { unread } = useNotifications();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-slate50 dark:bg-[#0b1020]">
      <aside className="w-64 shrink-0 bg-navy text-slate-200 flex flex-col">
        <div className="px-5 py-5 flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary grid place-items-center text-white font-bold">H</div>
          <div className="font-semibold tracking-tight">HireFlow AI</div>
        </div>
        <nav className="px-3 py-2 flex-1 space-y-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
          {user?.role === "admin" && (
            <NavLink to="/app/admin" className={({isActive}) => `flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"}`}>
              <span className="material-symbols-outlined text-[20px]">shield_person</span> Admin
            </NavLink>
          )}
        </nav>
        <div className="p-3 border-t border-white/10">
          <NavLink to="/app/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5">
            <span className="material-symbols-outlined text-[20px]">settings</span> Settings
          </NavLink>
          <button onClick={async () => { await logout(); navigate("/login"); }} className="w-full mt-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5">
            <span className="material-symbols-outlined text-[20px]">logout</span> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-6 flex items-center gap-4 border-b border-slate-200 bg-white dark:bg-[#0f1730] dark:border-white/10">
          <div className="relative flex-1 max-w-xl">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400">search</span>
            <input className="input pl-10" placeholder="Search candidates, jobs, interviews…" />
          </div>
          <button onClick={toggle} className="btn-ghost" title="Toggle theme">
            <span className="material-symbols-outlined">{theme === "dark" ? "light_mode" : "dark_mode"}</span>
          </button>
          <NavLink to="/app/notifications" className="btn-ghost relative" title="Notifications">
            <span className="material-symbols-outlined">notifications</span>
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 bg-danger text-white text-[10px] rounded-full px-1.5 py-0.5">{unread}</span>
            )}
          </NavLink>
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-white/10">
            <img alt="" src={user?.avatar || `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(user?.name || "U")}`} className="h-8 w-8 rounded-full bg-slate-100" />
            <div className="text-sm leading-tight">
              <div className="font-medium text-slate-900 dark:text-slate-100">{user?.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role}</div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
