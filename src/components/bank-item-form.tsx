import { useState } from "react";
import { Field, Modal } from "./primitives";
import { IconCheck } from "./icons";
import { CONTENT_TYPES } from "../constants";
import type {
  Account,
  ContentItem,
  ContentType,
  Draft,
  Footage,
} from "../types";

type FootageProps = {
  kind: "footage";
  accounts: Account[];
  initial: Footage | null;
  onSave: (data: Draft<Footage>) => void;
  onClose: () => void;
};

type ContentProps = {
  kind: "content";
  accounts: Account[];
  initial: ContentItem | null;
  onSave: (data: Draft<ContentItem>) => void;
  onClose: () => void;
};

type Props = FootageProps | ContentProps;

export default function BankItemForm(props: Props) {
  const { kind, accounts, initial, onClose } = props;
  const isFootage = kind === "footage";

  const [accountId, setAccountId] = useState<string>(
    initial?.accountId || accounts[0]?.id || "",
  );
  const [title, setTitle] = useState(initial?.title || "");
  const [link, setLink] = useState(initial?.link || "");
  const [contentType, setContentType] = useState<ContentType>(
    (initial && !isFootage
      ? (initial as ContentItem).contentType
      : CONTENT_TYPES[0]) as ContentType,
  );
  const [err, setErr] = useState("");

  const submit = () => {
    if (!title.trim()) return setErr("Title wajib diisi.");
    if (!link.trim())
      return setErr(
        isFootage ? "Link folder Drive wajib diisi." : "Link file wajib diisi.",
      );
    if (!accountId) return setErr("Pilih akun.");
    const baseFields = {
      accountId,
      title: title.trim(),
      link: link.trim(),
      used: initial?.used || false,
      dailyMenuId: initial?.dailyMenuId ?? null,
      createdAt: initial?.createdAt,
    };
    if (props.kind === "footage") {
      const data: Draft<Footage> = {
        ...baseFields,
        id: initial?.id,
        footageId: (initial as Footage | null)?.footageId ?? "",
      };
      props.onSave(data);
    } else {
      const init = initial as ContentItem | null;
      const data: Draft<ContentItem> = {
        ...baseFields,
        id: initial?.id,
        postingId: init?.postingId ?? "",
        contentType,
        posted: init?.posted || false,
      };
      props.onSave(data);
    }
  };

  return (
    <Modal
      title={
        initial
          ? `Edit ${isFootage ? "Footage" : "Konten"}`
          : `Tambah ${isFootage ? "Footage" : "Konten"}`
      }
      subtitle={
        isFootage
          ? "Footage berupa folder per topik. ID dibuat otomatis."
          : "Konten berupa file siap post. ID dibuat otomatis."
      }
      onClose={onClose}
    >
      <div className="form-grid-2">
        <Field label="Akun">
          <select
            className="select"
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
          >
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </Field>
        {isFootage ? (
          <Field label="ID Footage">
            <input
              className="input"
              value={
                (initial as Footage | null)?.footageId || "otomatis saat simpan"
              }
              disabled
            />
          </Field>
        ) : (
          <Field label="Tipe Konten">
            <select
              className="select"
              value={contentType}
              onChange={(e) => setContentType(e.target.value as ContentType)}
            >
              {CONTENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        )}
      </div>

      <Field
        label={
          isFootage ? "Title — kategori / shotlist" : "Title — judul konten"
        }
      >
        <input
          className="input"
          placeholder={
            isFootage
              ? "mis. B-roll produk — close up"
              : "mis. Reels tips merawat sepatu"
          }
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </Field>

      <Field label={isFootage ? "Link Folder Drive" : "Link File Hasil Output"}>
        <input
          className="input"
          placeholder="https://drive.google.com/…"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      </Field>

      {err && <p className="form-err">{err}</p>}
      <div className="row-end">
        <button className="btn btn-ghost" onClick={onClose}>
          Batal
        </button>
        <button className="btn btn-accent" onClick={submit}>
          <IconCheck size={16} /> {initial ? "Simpan" : "Submit"}
        </button>
      </div>
    </Modal>
  );
}
