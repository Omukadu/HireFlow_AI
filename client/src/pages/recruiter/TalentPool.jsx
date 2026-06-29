import { useEffect, useState } from "react";
import { settingsApi } from "../../api/settings.api.js";
import { PageHeader, Loader, Empty } from "../../components/ui/Primitives.jsx";

export default function TalentPool() {
  const [pools, setPools] = useState(null);
  const [name, setName] = useState("");
  const load = () => settingsApi.talentPools().then((d) => setPools(d.items || []));
  useEffect(() => { load(); }, []);

  const create = async () => { if (!name) return; await settingsApi.createPool({ name }); setName(""); load(); };

  if (!pools) return <Loader />;
  return (
    <>
      <PageHeader title="Talent pools" subtitle="Group candidates for future roles." actions={
        <div className="flex gap-2">
          <input className="input" placeholder="New pool name" value={name} onChange={(e) => setName(e.target.value)} />
          <button className="btn-primary" onClick={create}>Create</button>
        </div>
      } />
      {!pools.length ? <Empty icon="star" title="No talent pools yet" /> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pools.map((p) => (
            <div key={p._id} className="card p-5">
              <div className="font-semibold">{p.name}</div>
              <div className="text-xs text-slate-500 mt-1">{p.candidates?.length || 0} candidates</div>
              <div className="mt-3 flex -space-x-2">
                {p.candidates?.slice(0, 6).map((c) => (
                  <img key={c._id} src={c.avatar} className="h-7 w-7 rounded-full ring-2 ring-white bg-slate-100" alt="" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
