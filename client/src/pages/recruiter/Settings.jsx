import { useAuth } from "../../contexts/AuthContext.jsx";
import { useTheme } from "../../contexts/ThemeContext.jsx";
import { PageHeader } from "../../components/ui/Primitives.jsx";

export default function Settings() {
  const { user } = useAuth();
  const { theme, toggle } = useTheme();
  return (
    <>
      <PageHeader title="Settings" subtitle="Personal preferences and workspace." />
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold">Profile</h3>
          <div className="mt-4 space-y-3">
            <div><label className="label">Name</label><input className="input mt-1" defaultValue={user?.name} /></div>
            <div><label className="label">Email</label><input className="input mt-1" defaultValue={user?.email} disabled /></div>
            <div><label className="label">Title</label><input className="input mt-1" defaultValue={user?.title} /></div>
            <button className="btn-primary">Save</button>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold">Appearance</h3>
          <div className="mt-3 flex items-center justify-between">
            <div className="text-sm text-slate-600">Dark mode</div>
            <button onClick={toggle} className="btn-secondary capitalize">{theme}</button>
          </div>
        </div>
      </div>
    </>
  );
}
