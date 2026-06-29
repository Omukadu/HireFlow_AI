import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import { jobsApi } from "../../api/jobs.api.js";
import { PageHeader, Loader } from "../../components/ui/Primitives.jsx";

const STAGES = [
  { key: "applied", label: "Applied" },
  { key: "screening", label: "Screening" },
  { key: "interview", label: "Interview" },
  { key: "offer", label: "Offer" },
  { key: "hired", label: "Hired" },
  { key: "rejected", label: "Rejected" },
];

export default function Pipeline() {
  const [board, setBoard] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [jobId, setJobId] = useState("");

  const fetchBoard = (job) =>
    api.get("/applications/pipeline", { params: job ? { job } : {} }).then((r) => setBoard(r.data.board));

  useEffect(() => {
    jobsApi.list({ limit: 100 }).then((d) => setJobs(d.items));
    fetchBoard();
  }, []);
  useEffect(() => { fetchBoard(jobId); }, [jobId]);

  const onDrop = async (e, stage) => {
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;
    await api.post(`/applications/${id}/stage`, { stage });
    fetchBoard(jobId);
  };

  return (
    <>
      <PageHeader title="Candidate pipeline" subtitle="Drag cards across stages." actions={
        <select className="input max-w-xs" value={jobId} onChange={(e) => setJobId(e.target.value)}>
          <option value="">All jobs</option>
          {jobs.map((j) => <option key={j._id} value={j._id}>{j.title}</option>)}
        </select>
      } />
      {!board ? <Loader /> : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {STAGES.map((s) => (
            <div key={s.key}
                 onDragOver={(e) => e.preventDefault()}
                 onDrop={(e) => onDrop(e, s.key)}
                 className="rounded-xl bg-slate-100 p-3 min-h-[400px]">
              <div className="flex justify-between items-center mb-3">
                <div className="font-semibold text-sm">{s.label}</div>
                <span className="badge-slate">{board[s.key]?.length ?? 0}</span>
              </div>
              <div className="space-y-2">
                {board[s.key]?.map((a) => (
                  <div key={a._id} draggable
                       onDragStart={(e) => e.dataTransfer.setData("text/plain", a._id)}
                       className="card p-3 cursor-grab">
                    <div className="flex items-center gap-2">
                      <img src={a.candidate?.avatar} className="h-7 w-7 rounded-full bg-slate-100" alt="" />
                      <div>
                        <div className="text-sm font-medium">{a.candidate?.fullName}</div>
                        <div className="text-xs text-slate-500">{a.candidate?.currentTitle}</div>
                      </div>
                    </div>
                    <div className="mt-2 flex justify-between items-center text-xs text-slate-500">
                      <span>{a.job?.title}</span>
                      <span className="badge-blue">{a.candidate?.aiScore}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
