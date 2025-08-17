import Modal from "./Modal";
import { useState } from "react";

export default function DetailedFiltersModal({ open, onClose, onApply }) {
  const [unitType, setUnitType] = useState("");
  const [date, setDate] = useState("");

  return (
    <Modal open={open} onClose={onClose}>
      <h3>Detailed Filters</h3>
      <div style={{ marginBottom: 10 }}>
        <label>
          Unit Type:
          <input value={unitType} onChange={(e) => setUnitType(e.target.value)} />
        </label>
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>
          Created At:
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>
      <button
        onClick={() => onApply({ unitType, created_at: date })}
        style={{ background: "#2563eb", color: "white", padding: "8px 16px" }}
      >
        Apply
      </button>
    </Modal>
  );
}

