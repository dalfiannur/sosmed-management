import type { ReactNode } from "react";
import { TYPE_META } from "../constants";
import type { CategoryType } from "../types";
import { IconClose } from "./icons";

interface ModalProps {
  title: ReactNode;
  subtitle?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}

export function Modal({
  title,
  subtitle,
  onClose,
  children,
  wide,
}: ModalProps) {
  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className={"modal" + (wide ? " modal-wide" : "")}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <h3>{title}</h3>
            {subtitle && <p className="modal-sub">{subtitle}</p>}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup">
            <IconClose size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
}

export function Field({ label, hint, children }: FieldProps) {
  return (
    <label className="field">
      <span className="field-label">
        {label} {hint && <em className="field-hint">{hint}</em>}
      </span>
      {children}
    </label>
  );
}

export function TypeTag({ type }: { type: CategoryType | string }) {
  const m = TYPE_META[type as CategoryType] || TYPE_META.general;
  return <span className={"type-tag " + m.cls}>{m.label}</span>;
}

interface EmptyProps {
  icon: ReactNode;
  title: ReactNode;
  text: ReactNode;
}

export function Empty({ icon, title, text }: EmptyProps) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}

interface ConfirmProps {
  text: ReactNode;
  onYes: () => void;
  onNo: () => void;
}

export function Confirm({ text, onYes, onNo }: ConfirmProps) {
  return (
    <Modal title="Konfirmasi" onClose={onNo}>
      <p style={{ margin: "0 0 22px", color: "var(--muted)", lineHeight: 1.6 }}>
        {text}
      </p>
      <div className="row-end">
        <button className="btn btn-ghost" onClick={onNo}>
          Batal
        </button>
        <button className="btn btn-danger" onClick={onYes}>
          Ya, hapus
        </button>
      </div>
    </Modal>
  );
}
