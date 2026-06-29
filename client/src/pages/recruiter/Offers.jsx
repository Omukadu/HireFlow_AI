import { useEffect, useState } from "react";
import { offerApi } from "../../api/offer.api.js";
import { PageHeader, Loader, Empty } from "../../components/ui/Primitives.jsx";
import { formatCurrency, formatDate } from "../../utils/format.js";

export default function Offers() {
  const [data, setData] = useState(null);
  useEffect(() => { offerApi.list().then(setData); }, []);
  if (!data) return <Loader />;
  if (!data.items.length) return <Empty icon="description" title="No offers yet" />;
  return (
    <>
      <PageHeader title="Offers" subtitle="Track open offers and acceptances." />
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead><tr><th className="th">Candidate</th><th className="th">Role</th><th className="th">Salary</th><th className="th">Start</th><th className="th">Status</th></tr></thead>
          <tbody>
            {data.items.map((o) => (
              <tr key={o._id}>
                <td className="td">{o.candidate?.fullName}</td>
                <td className="td">{o.job?.title}</td>
                <td className="td">{formatCurrency(o.salary, o.currency)}</td>
                <td className="td">{formatDate(o.startDate)}</td>
                <td className="td"><span className={`badge-${o.status === "accepted" ? "green" : o.status === "rejected" ? "red" : "amber"} capitalize`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
