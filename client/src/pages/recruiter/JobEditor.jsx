import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { jobsApi } from "../../api/jobs.api.js";
import { aiApi } from "../../api/ai.api.js";
import { PageHeader } from "../../components/ui/Primitives.jsx";

export default function JobEditor() {
  const { id } = useParams();
  const isNew = !id;
  const nav = useNavigate();
  const { register, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: { title: "", workType: "remote", employmentType: "full_time", status: "open", skills: [] },
  });
  const [aiLoading, setAiLoading] = useState(false);
  const skills = watch("skills") || [];

  useEffect(() => {
    if (!isNew) jobsApi.get(id).then((j) => reset({ ...j, skills: j.skills || [] }));
  }, [id]);

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      requirements: typeof data.requirements === "string" ? data.requirements.split("\n").filter(Boolean) : data.requirements,
      responsibilities: typeof data.responsibilities === "string" ? data.responsibilities.split("\n").filter(Boolean) : data.responsibilities,
    };
    const job = isNew ? await jobsApi.create(payload) : await jobsApi.update(id, payload);
    nav(`/app/jobs/${job._id}`);
  };

  const runAI = async () => {
    setAiLoading(true);
    try {
      const out = await aiApi.generateJD({ title: watch("title"), skills });
      setValue("description", out.summary);
      setValue("requirements", (out.requirements || []).join("\n"));
      setValue("responsibilities", (out.responsibilities || []).join("\n"));
      setValue("benefits", out.benefits || []);
      setValue("skills", out.skills || skills);
    } finally { setAiLoading(false); }
  };

  return (
    <>
      <PageHeader title={isNew ? "New job" : "Edit job"} subtitle="Use AI to draft a high-converting JD." />
      <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5">
            <label className="label">Job title</label>
            <input className="input mt-1" placeholder="Senior Frontend Engineer" {...register("title", { required: true })} />
            <div className="mt-4 flex justify-between items-center">
              <div className="text-sm text-slate-500">Have AI draft the description from the title and skills.</div>
              <button type="button" onClick={runAI} disabled={aiLoading} className="btn-secondary">
                <span className="material-symbols-outlined">auto_awesome</span>{aiLoading ? "Generating…" : "Generate with AI"}
              </button>
            </div>
          </div>
          <div className="card p-5"><label className="label">Description</label>
            <textarea rows={6} className="input mt-1" {...register("description")} /></div>
          <div className="card p-5"><label className="label">Responsibilities (one per line)</label>
            <textarea rows={6} className="input mt-1" {...register("responsibilities")} /></div>
          <div className="card p-5"><label className="label">Requirements (one per line)</label>
            <textarea rows={6} className="input mt-1" {...register("requirements")} /></div>
        </div>
        <div className="space-y-4">
          <div className="card p-5 space-y-3">
            <div><label className="label">Location</label><input className="input mt-1" {...register("location")} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Work type</label>
                <select className="input mt-1" {...register("workType")}><option>remote</option><option>hybrid</option><option>onsite</option></select>
              </div>
              <div><label className="label">Employment</label>
                <select className="input mt-1" {...register("employmentType")}>
                  <option value="full_time">Full-time</option><option value="part_time">Part-time</option>
                  <option value="contract">Contract</option><option value="internship">Internship</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Min salary</label><input className="input mt-1" type="number" {...register("salaryMin")} /></div>
              <div><label className="label">Max salary</label><input className="input mt-1" type="number" {...register("salaryMax")} /></div>
            </div>
            <div><label className="label">Openings</label><input className="input mt-1" type="number" {...register("openings", { valueAsNumber: true })} /></div>
            <div><label className="label">Status</label>
              <select className="input mt-1" {...register("status")}><option>open</option><option>paused</option><option>closed</option><option>draft</option></select>
            </div>
          </div>
          <div className="card p-5">
            <label className="label">Skills</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.map((s, i) => (
                <span key={s + i} className="badge-blue flex items-center gap-1">{s}
                  <button type="button" onClick={() => setValue("skills", skills.filter((_, j) => j !== i))}>×</button>
                </span>
              ))}
            </div>
            <input className="input mt-2" placeholder="Type and press Enter…" onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget.value.trim()) {
                e.preventDefault();
                setValue("skills", [...skills, e.currentTarget.value.trim()]);
                e.currentTarget.value = "";
              }
            }} />
          </div>
          <button className="btn-primary w-full">Save job</button>
        </div>
      </form>
    </>
  );
}
