import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { PageHeader, Loader } from "../../components/ui/Primitives.jsx";
import api from "../../api/axios.js";

export default function CandidatePortal() {
  const { user } = useAuth();
  const [apps, setApps] = useState(null);
  useEffect(() => {
    api.get("/applications", { params: { candidate: user?._id } }).then((r) => setApps(r.data.items));
  }, [user]);
  return (
    <>
      <PageHeader title="My applications" subtitle="Track the status of your applications." />
      {!apps ? <Loader /> : !apps.length ? <p className="text-slate-500">No applications yet.</p> : (
        <div className="card divide-y divide-slate-100">
          {apps.map((a) => (
            <div key={a._id} className="p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">{a.job?.title}</div>
                <div className="text-xs text-slate-500">{a.job?.company?.name}</div>
              </div>
              <span className="badge-blue capitalize">{a.stage}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
