// FilterModal.jsx
import { useMemo, useState } from "react";
import Modal from "./Modal";
import FilterField from "./FilterField";
import { fieldsConfig, QueryType } from "./fieldsConfig";

/**
 * Props:
 * - variant: "quick" | "detailed"
 * - open, onClose
 * - onSubmit(payload)
 *    - quick => { key, label, fieldType, selectedQueryType, value }
 *    - detailed => [{ ...same fields... }, ...]
 *
 * Note: This component does not own or apply filters—App decides how to merge/use.
 */
export default function FilterModal({ variant = "quick", open, onClose, onSubmit }) {
  const all = useMemo(() => Object.values(fieldsConfig), []);
  const quickFields = useMemo(() => all.filter((f) => f.quick), [all]);

  // ---- QUICK: single item local state ----
  const [quickKey, setQuickKey] = useState(quickFields[0]?.key || "");
  const quickField = useMemo(() => quickFields.find((f) => f.key === quickKey), [quickFields, quickKey]);
  const [quickValue, setQuickValue] = useState(quickField?.defaultValue ?? "");
  const [quickQT, setQuickQT] = useState(quickField?.queryTypes?.[0] || QueryType.Exact);

  // keep quick controls in sync when field changes
  const handleQuickFieldChange = (newKey) => {
    setQuickKey(newKey);
    const f = quickFields.find((x) => x.key === newKey);
    setQuickValue(f?.defaultValue ?? "");
    setQuickQT(f?.queryTypes?.[0] || QueryType.Exact);
  };

  // ---- DETAILED: multiple items local state ----
  const [detailedItems, setDetailedItems] = useState([]); // array of {key,label,fieldType,selectedQueryType,value}

  const addDetailed = (f) => {
    if (detailedItems.some((x) => x.key === f.key)) return;
    setDetailedItems((prev) => [
      ...prev,
      {
        key: f.key,
        label: f.label,
        fieldType: f.fieldType,
        selectedQueryType: f.queryTypes?.[0] || QueryType.Exact,
        value: f.defaultValue,
      },
    ]);
  };

  const updateDetailed = (key, patch) => {
    setDetailedItems((prev) => prev.map((it) => (it.key === key ? { ...it, ...patch } : it)));
  };

  const removeDetailed = (key) => {
    setDetailedItems((prev) => prev.filter((it) => it.key !== key));
  };

  const handleApply = () => {
    if (variant === "quick" && quickField) {
      onSubmit({
        key: quickField.key,
        label: quickField.label,
        fieldType: quickField.fieldType,
        selectedQueryType: quickQT,
        value: quickValue,
      });
    } else if (variant === "detailed") {
      onSubmit(detailedItems);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <h3 style={{ marginTop: 0 }}>{variant === "quick" ? "Quick Filter" : "Detailed Filters"}</h3>

      {variant === "quick" ? (
        <div style={{ display: "grid", gap: 12 }}>
          {/* pick one quick field */}
          <div>
            <label style={subtle}>Field</label>
            <select value={quickKey} onChange={(e) => handleQuickFieldChange(e.target.value)} style={input}>
              {quickFields.map((f) => (
                <option key={f.key} value={f.key}>{f.label}</option>
              ))}
            </select>
          </div>

          {/* one reusable field */}
          {quickField && (
            <FilterField
              compact
              field={quickField}
              value={quickValue}
              selectedQueryType={quickQT}
              onChangeValue={setQuickValue}
              onChangeQueryType={setQuickQT}
            />
          )}
        </div>
      ) : (
        <>
          {/* palette to add fields */}
          <div style={{ marginBottom: 10 }}>
            <div style={subtle}>Add fields</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {all.map((f) => (
                <button key={f.key} onClick={() => addDetailed(f)} style={pill}>
                  + {f.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
            {detailedItems.length === 0 && <div style={subtle}>No fields added yet.</div>}
            {detailedItems.map((it) => {
              const field = all.find((f) => f.key === it.key);
              if (!field) return null;
              return (
                <div key={it.key} style={{ position: "relative" }}>
                  <button onClick={() => removeDetailed(it.key)} style={xBtn} title="Remove">×</button>
                  <FilterField
                    field={field}
                    value={it.value}
                    selectedQueryType={it.selectedQueryType}
                    onChangeValue={(val) => updateDetailed(it.key, { value: val })}
                    onChangeQueryType={(qt) => updateDetailed(it.key, { selectedQueryType: qt })}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
        <button style={ghost} onClick={onClose}>Cancel</button>
        <button style={primary} onClick={handleApply}>Apply</button>
      </div>
    </Modal>
  );
}

const subtle = { fontSize: 12, color: "#475569", marginBottom: 6 };
const input = { border: "1px solid #cbd5e1", padding: "8px 10px", borderRadius: 8, width: "100%" };
const pill = { border: "1px solid #cbd5e1", background: "#fff", borderRadius: 999, padding: "4px 10px", cursor: "pointer" };
const xBtn = { position: "absolute", top: 6, right: 6, border: "none", background: "#fee2e2", color: "#991b1b", borderRadius: 6, padding: "0 6px", cursor: "pointer" };
const ghost = { border: "1px solid #cbd5e1", background: "#fff", padding: "8px 14px", borderRadius: 8, cursor: "pointer" };
const primary = { background: "#2563eb", border: "none", color: "#fff", padding: "8px 14px", borderRadius: 8, cursor: "pointer" };
