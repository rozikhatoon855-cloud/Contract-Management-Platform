import { useMemo, useState } from "react";
import Card from "../Components/Card";
import Button from "../Components/Button";
import StatusBadge from "../Components/Statusbadge";

export default function Contract({ blueprint, onSaveContract }) {
  const [values, setValues] = useState({});
  const [status, setStatus] = useState("Created");

  const nextStatus = useMemo(() => ({
    Created: "Approved",
    Approved: "Sent",
    Sent: "Signed",
    Signed: "Locked",
  }), []);

  if (!blueprint) return <div className="small">No blueprint selected.</div>;

  const isFinal = status === "Locked" || status === "Revoked";
  const canSave = status === "Signed" || status === "Locked";

  const moveNext = () => {
    if (isFinal) return;
    setStatus(nextStatus[status] || status);
  };

  const revoke = () => {
    if (status === "Locked") return;
    setStatus("Revoked");
  };

  const setFieldValue = (label, v) => setValues((p)=>({ ...p, [label]: v }));

  const renderInput = (type, label) => {
    if (type === "Text" || type === "Signature") {
      return (
        <input
          className="input"
          disabled={isFinal}
          placeholder={type === "Signature" ? "Type your name" : label}
          value={values[label] || ""}
          onChange={(e)=>setFieldValue(label, e.target.value)}
        />
      );
    }
    if (type === "Date") {
      return (
        <input
          className="input"
          type="date"
          disabled={isFinal}
          value={values[label] || ""}
          onChange={(e)=>setFieldValue(label, e.target.value)}
        />
      );
    }
    if (type === "Checkbox") {
      return (
        <input
          type="checkbox"
          disabled={isFinal}
          checked={values[label] || false}
          onChange={(e)=>setFieldValue(label, e.target.checked)}
        />
      );
    }
    return null;
  };

  const save = () => {
    onSaveContract({
      id: Date.now(),
      name: `${blueprint.name} Contract`,
      blueprintName: blueprint.name,
      status,
      date: new Date().toLocaleDateString(),
      values
    });
  };

  return (
    <div className="grid">
      <Card
        title="Create Contract"
        right={<StatusBadge status={status} />}
      >
        <div className="small"><b>Blueprint:</b> {blueprint.name}</div>

        <div className="row" style={{marginTop:12}}>
          <Button variant="primary" onClick={moveNext} disabled={isFinal}>Next Status</Button>
          <Button variant="danger" onClick={revoke} disabled={isFinal}>Revoke</Button>
          <Button variant="success" onClick={save} disabled={!canSave}>Save Contract</Button>
        </div>

        <div className="toast">
          Note: Fields become non-editable when the contract status is Locked or Revoked.
        </div>
      </Card>

      <Card title="Fill Fields">
        {blueprint.fields.map((t, i) => {
          const label = `Field ${i+1} (${t})`;
          return (
            <div key={i} style={{marginBottom:12}}>
              <div className="small" style={{marginBottom:6}}><b>{label}</b></div>
              {renderInput(t, label)}
            </div>
          );
        })}

        <hr className="hr" />

        <div className="small" style={{marginBottom:6}}><b>Preview Values</b></div>
        <pre style={{
          margin:0,
          padding:12,
          borderRadius:14,
          border:"1px solid var(--border)",
          background:"rgba(0,0,0,.20)",
          overflow:"auto"
        }}>
{JSON.stringify(values, null, 2)}
        </pre>
      </Card>
    </div>
  );
}
