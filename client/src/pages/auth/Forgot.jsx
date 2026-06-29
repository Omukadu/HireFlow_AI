import { useState } from "react";
import { useForm } from "react-hook-form";
import { authApi } from "../../api/auth.api.js";
import { AuthShell } from "./Login.jsx";

export default function Forgot() {
  const { register, handleSubmit } = useForm();
  const [sent, setSent] = useState(null);
  const onSubmit = async ({ email }) => {
    const out = await authApi.forgot(email);
    setSent(out.resetToken ? `Demo reset token: ${out.resetToken}` : "If the email exists, you'll receive a reset link.");
  };
  return (
    <AuthShell title="Forgot password" subtitle="We'll send a reset link.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input className="input" placeholder="you@company.com" {...register("email", { required: true })} />
        <button className="btn-primary w-full">Send reset link</button>
        {sent && <p className="text-xs text-slate-500 break-all">{sent}</p>}
      </form>
    </AuthShell>
  );
}
