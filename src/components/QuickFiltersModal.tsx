import Modal from "./Modal";
import { useState } from "react";

export default function QuickFiltersModal({ open, onClose, filters, setFilters, onApply }) {
  const [status, setStatus] = useState("active");

  return (
    <Modal open={open} onClose={onClose}>
      <h3>Quick Filters</h3>
      <label>
        Status:
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </label>
      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => onApply({ status })}
          style={{ background: "#2563eb", color: "white", padding: "8px 16px" }}
        >
          Apply
        </button>
      </div>
    </Modal>
  );
}

