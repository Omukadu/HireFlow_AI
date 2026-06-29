import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { AuthShell } from "./Login.jsx";

export default function Register() {
  const { register, handleSubmit } = useForm({ defaultValues: { role: "recruiter" } });
  const { register: doRegister } = useAuth();
  const nav = useNavigate();
  const [err, setErr] = useState(null);

  const onSubmit = async (data) => {
    setErr(null);
    try { await doRegister(data); nav("/app"); }
    catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };

  return (
    <AuthShell title="Create your account" subtitle="Spin up a HireFlow AI workspace in under a minute.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div><label className="label">Full name</label><input className="input mt-1" {...register("name", { required: true })} /></div>
        <div><label className="label">Work email</label><input className="input mt-1" type="email" {...register("email", { required: true })} /></div>
        <div><label className="label">Password</label><input className="input mt-1" type="password" {...register("password", { required: true, minLength: 8 })} /></div>
        <div><label className="label">Role</label>
          <select className="input mt-1" {...register("role")}>
            <option value="recruiter">Recruiter</option>
            <option value="interviewer">Interviewer</option>
            <option value="candidate">Candidate</option>
          </select>
        </div>
        {err && <p className="text-sm text-danger">{err}</p>}
        <button className="btn-primary w-full">Create account</button>
        <p className="text-sm text-center text-slate-500">Have an account? <Link to="/login" className="text-primary">Sign in</Link></p>
      </form>
    </AuthShell>
  );
}
