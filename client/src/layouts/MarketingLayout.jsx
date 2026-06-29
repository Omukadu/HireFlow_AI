import { Link, NavLink, Outlet } from "react-router-dom";

export default function MarketingLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary grid place-items-center text-white font-bold">H</div>
            <span className="font-semibold">HireFlow AI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
            <NavLink to="/" end className={({isActive}) => isActive ? "text-slate-900 font-medium" : ""}>Home</NavLink>
            <NavLink to="/careers" className={({isActive}) => isActive ? "text-slate-900 font-medium" : ""}>Careers</NavLink>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost">Sign in</Link>
            <Link to="/register" className="btn-primary">Get started</Link>
          </div>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} HireFlow AI — Hire faster with intelligence.
      </footer>
    </div>
  );
}
