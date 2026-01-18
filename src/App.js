import { useState } from "react";
import Blueprints from "./Pages/Blueprints";
import Contract from "./Pages/Contract";
import Dashboard from "./Pages/Dashboard";
import Button from "./Components/Button";

export default function App() {
  const [page, setPage] = useState("blueprints");
  const [blueprints, setBlueprints] = useState([]);
  const [selectedBlueprint, setSelectedBlueprint] = useState(null);
  const [contracts, setContracts] = useState([]);


  const saveBlueprint = (bp) => {
    setBlueprints((prev) => [...prev, bp]);
  };

  const createContract = (bp) => {
    setSelectedBlueprint(bp);
    setPage("contract");
  };

  const saveContract = (contract) => {
    setContracts((prev) => [...prev, contract]);
    setPage("dashboard");
  };

  const clearContracts = () => {
    setContracts([]);
  };

  return (
    <div className="container">
      <div className="shell">
        {/* ===== HEADER ===== */}
        <div className="topbar">
          <h1>Contract Management Platform</h1>
        </div>

        {/* ===== NAV BUTTONS ===== */}
        <div className="nav">
          <Button
            variant={page === "blueprints" ? "primary" : "default"}
            onClick={() => setPage("blueprints")}
          >
            Blueprints
          </Button>

          <Button
            variant={page === "dashboard" ? "primary" : "default"}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </Button>

          <Button variant="danger" onClick={clearContracts}>
            Clear Contracts
          </Button>
        </div>

        {/* ===== PAGE CONTENT ===== */}
        {page === "blueprints" && (
          <Blueprints
            blueprints={blueprints}
            onSaveBlueprint={saveBlueprint}
            onCreateContract={createContract}
          />
        )}

        {page === "contract" && (
          <Contract
            blueprint={selectedBlueprint}
            onSaveContract={saveContract}
          />
        )}

        {page === "dashboard" && <Dashboard contracts={contracts} />}
      </div>
    </div>
  );
}
