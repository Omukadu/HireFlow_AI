import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setErr(null); setLoading(true);
    try {
      await login(data.email, data.password);
      nav(loc.state?.from || "/app");
    } catch (e) {
      setErr(e.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your HireFlow AI workspace.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <input className="input mt-1" type="email" {...register("email", { required: true })} />
          {errors.email && <p className="text-danger text-xs mt-1">Email is required</p>}
        </div>
        <div>
          <div className="flex justify-between"><label className="label">Password</label>
            <Link to="/forgot-password" className="text-xs text-primary">Forgot?</Link>
          </div>
          <input className="input mt-1" type="password" {...register("password", { required: true })} />
        </div>
        {err && <p className="text-sm text-danger">{err}</p>}
        <button disabled={loading} className="btn-primary w-full">{loading ? "Signing in…" : "Sign in"}</button>
        <p className="text-sm text-center text-slate-500">No account? <Link to="/register" className="text-primary">Create one</Link></p>
        <div className="text-xs text-slate-400 text-center border-t border-slate-100 pt-3">
          Demo: <code>recruiter@hireflow.ai</code> / <code>Recruit@123</code>
        </div>
      </form>
    </AuthShell>
  );
}

export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex bg-navy text-white p-12 flex-col justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-primary grid place-items-center font-bold">H</div>
          <span className="font-semibold">HireFlow AI</span>
        </Link>
        <div>
          <h2 className="text-3xl font-semibold">Hire 10× faster with AI.</h2>
          <p className="mt-3 text-slate-300 max-w-md">Source, screen and schedule top talent — all in one intelligent ATS.</p>
        </div>
        <p className="text-xs text-slate-400">© {new Date().getFullYear()} HireFlow AI</p>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm text-slate-500 mt-1 mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
