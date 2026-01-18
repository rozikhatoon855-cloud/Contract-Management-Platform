import { useMemo, useState } from "react";
import Card from "../Components/Card";
import StatusBadge from "../Components/Statusbadge";

export default function Dashboard({ contracts }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    return contracts
      .filter(c => {
        if (filter === "All") return true;
        return c.status === filter;
      })
      .filter(c => {
        const text = `${c.name} ${c.blueprintName} ${c.status}`.toLowerCase();
        return text.includes(q.toLowerCase());
      });
  }, [contracts, q, filter]);

  const statuses = ["All", "Created", "Approved", "Sent", "Signed", "Locked", "Revoked"];

  return (
    <Card
      title="Contracts Dashboard"
      right={<span className="small">{filtered.length} shown</span>}
    >
      <div className="row" style={{marginBottom:12}}>
        <div style={{flex:1, minWidth:240}}>
          <input className="input" placeholder="Search by name, blueprint, status..." value={q} onChange={(e)=>setQ(e.target.value)} />
        </div>
        <div style={{minWidth:200}}>
          <select className="select" value={filter} onChange={(e)=>setFilter(e.target.value)}>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="small">No contracts found.</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Contract Name</th>
              <th>Blueprint</th>
              <th>Status</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.blueprintName}</td>
                <td><StatusBadge status={c.status} /></td>
                <td>{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}
