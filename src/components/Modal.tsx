import { createPortal } from "react-dom";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  const root = document.getElementById("modal-root") || document.body;
  return createPortal(
    <div style={overlay} onClick={onClose}>
      <div style={dialog} onClick={(e) => e.stopPropagation()}>
        <button style={close} onClick={onClose}>×</button>
        {children}
      </div>
    </div>,
    root
  );
}

const overlay = {
  position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
  display: "flex", alignItems: "center", justifyContent: "center"
};
const dialog = { background: "#fff", padding: 20, borderRadius: 8, minWidth: 400, position: "relative" };
const close = { position: "absolute", top: 10, right: 10, fontSize: 20, border: "none", background: "transparent" };

