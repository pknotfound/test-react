// FilterField.jsx
import { QueryType, FieldType } from "./fieldsConfig";

function SelectSingle({ options = [], value, onChange }) {
  return (
    <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} style={styles.input}>
      <option value="">Select…</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
}

function SelectMulti({ options = [], values = [], onChange }) {
  const toggle = (v) => {
    const set = new Set(values || []);
    set.has(v) ? set.delete(v) : set.add(v);
    onChange([...set]);
  };
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {options.map((o) => {
        const active = (values || []).includes(o.value);
        return (
          <button
            key={o.value}
            onClick={() => toggle(o.value)}
            style={{
              ...styles.chip,
              background: active ? "#ede9fe" : "#fff",
              borderColor: active ? "#a78bfa" : "#cbd5e1",
              color: active ? "#5b21b6" : "#0f172a",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function TextInput({ value, onChange, type = "text" }) {
  return (
    <input
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      style={styles.input}
    />
  );
}

function Toggle({ checked, onChange }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{checked ? "Yes" : "No"}</span>
    </label>
  );
}

function DateExact({ value, onChange }) {
  return <input type="date" value={value || ""} onChange={(e) => onChange(e.target.value)} style={styles.input} />;
}

function DateRange({ value = {}, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <input
        type="date"
        value={value.gte || ""}
        onChange={(e) => onChange({ ...value, gte: e.target.value })}
        style={styles.input}
      />
      <input
        type="date"
        value={value.lte || ""}
        onChange={(e) => onChange({ ...value, lte: e.target.value })}
        style={styles.input}
      />
    </div>
  );
}

export default function FilterField({
  field,
  value,
  selectedQueryType,
  onChangeValue,
  onChangeQueryType,
  compact = false,
}) {
  const showQueryType = (field.queryTypes?.length || 0) > 1 && !compact;

  const renderBody = () => {
    switch (field.fieldType) {
      case FieldType.String:
        return <TextInput value={value} onChange={onChangeValue} />;

      case FieldType.Number:
        return <TextInput type="number" value={value} onChange={onChangeValue} />;

      case FieldType.Boolean:
        return <Toggle checked={!!value} onChange={onChangeValue} />;

      case FieldType.MultiSelect: {
        if (selectedQueryType === QueryType.Multiple) {
          return <SelectMulti options={field.options} values={Array.isArray(value) ? value : []} onChange={onChangeValue} />;
        }
        return <SelectSingle options={field.options} value={Array.isArray(value) ? "" : value} onChange={onChangeValue} />;
      }

      case FieldType.DateRange: {
        if (selectedQueryType === QueryType.DateRange) {
          return <DateRange value={value} onChange={onChangeValue} />;
        }
        return <DateExact value={value} onChange={onChangeValue} />;
      }

      default:
        return null;
    }
  };

  return (
    <div style={{ ...styles.card, ...(compact ? styles.compactCard : {}) }}>
      {!compact && <div style={styles.label}>{field.label}</div>}

      {showQueryType && (
        <select
          value={selectedQueryType}
          onChange={(e) => onChangeQueryType(e.target.value)}
          style={{ ...styles.input, marginBottom: 8 }}
        >
          {field.queryTypes.map((qt) => (
            <option key={qt} value={qt}>{qt}</option>
          ))}
        </select>
      )}

      {renderBody()}
    </div>
  );
}

const styles = {
  card: { border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, background: "#fff" },
  compactCard: { padding: 8 },
  label: { fontSize: 12, fontWeight: 600, color: "#334155", marginBottom: 6 },
  input: { border: "1px solid #cbd5e1", padding: "8px 10px", borderRadius: 8, width: "100%" },
  chip: { border: "1px solid", padding: "4px 8px", borderRadius: 999, cursor: "pointer" },
};
