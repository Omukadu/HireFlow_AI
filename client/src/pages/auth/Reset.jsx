import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authApi } from "../../api/auth.api.js";
import { AuthShell } from "./Login.jsx";

export default function Reset() {
  const [params] = useSearchParams();
  const { register, handleSubmit } = useForm({ defaultValues: { token: params.get("token") || "" } });
  const nav = useNavigate();
  const [err, setErr] = useState(null);
  const onSubmit = async (data) => {
    try { await authApi.reset(data.token, data.password); nav("/login"); }
    catch (e) { setErr(e.response?.data?.message || "Failed"); }
  };
  return (
    <AuthShell title="Reset password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input className="input" placeholder="Reset token" {...register("token", { required: true })} />
        <input className="input" placeholder="New password" type="password" {...register("password", { required: true, minLength: 8 })} />
        {err && <p className="text-sm text-danger">{err}</p>}
        <button className="btn-primary w-full">Reset password</button>
      </form>
    </AuthShell>
  );
}
