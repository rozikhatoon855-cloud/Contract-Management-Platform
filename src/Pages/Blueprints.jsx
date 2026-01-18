import { useState } from "react";
import Card from "../Components/Card";
import Button from "../Components/Button";

export default function Blueprints({ blueprints, onSaveBlueprint, onCreateContract }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [fields, setFields] = useState([]);

  const addField = () => {
    if (!type) return;
    setFields((prev) => [...prev, type]);
    setType("");
  };

  const saveBlueprint = () => {
    if (!name.trim()) return;
    if (fields.length === 0) return;

    onSaveBlueprint({
      id: Date.now(),
      name: name.trim(),
      fields,
    });

    setName("");
    setFields([]);
    setType("");
  };

  return (
    /* ===== VERTICAL LAYOUT (TOP → BOTTOM) ===== */
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      {/* ===== CREATE BLUEPRINT (TOP) ===== */}
      <Card title="Create Blueprint" right={<span className="small">Templates</span>}>
        <div style={{ marginBottom: 12 }}>
          <label className="small">Blueprint name</label>
          <input
            className="input"
            placeholder="e.g., Employee Contract"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="row" style={{ marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <label className="small">Field type</label>
            <select
              className="select"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">Select</option>
              <option value="Text">Text</option>
              <option value="Date">Date</option>
              <option value="Checkbox">Checkbox</option>
              <option value="Signature">Signature</option>
            </select>
          </div>

          <Button onClick={addField}>Add Field</Button>
          <Button variant="success" onClick={saveBlueprint}>
            Save Blueprint
          </Button>
        </div>

        <hr className="hr" />

        <div>
          <div className="small" style={{ marginBottom: 6 }}>
            Current fields
          </div>
          {fields.length === 0 ? (
            <div className="small">No fields added yet.</div>
          ) : (
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {fields.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          )}
        </div>
      </Card>

      {/* ===== SAVED BLUEPRINTS (BOTTOM) ===== */}
      <Card
        title="Saved Blueprints"
        right={<span className="small">{blueprints.length} saved</span>}
      >
        {blueprints.length === 0 ? (
          <div className="small">No saved blueprints yet.</div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {blueprints.map((bp) => (
              <li
                key={bp.id}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: 14,
                  marginBottom: 12,
                  background: "rgba(0,0,0,.05)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800 }}>{bp.name}</div>
                    <div className="small">{bp.fields.length} fields</div>
                  </div>

                  <Button variant="primary" onClick={() => onCreateContract(bp)}>
                    Create Contract
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
