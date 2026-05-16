import { useState } from "react";
import { Modal } from "./primitives";
import { IconEdit, IconPlus, IconTrash } from "./icons";
import { uid } from "../utils";
import type {
  Account,
  AskDelete,
  CalendarEntry,
  ContentItem,
  DailyMenu,
  Footage,
} from "../types";

interface Props {
  accounts: Account[];
  dailyMenus: DailyMenu[];
  footage: Footage[];
  content: ContentItem[];
  calendar: CalendarEntry[];
  updateAccounts: (next: Account[]) => void;
  askDelete: AskDelete;
  onClose: () => void;
}

export default function AccountManager({
  accounts,
  dailyMenus,
  footage,
  content,
  calendar,
  updateAccounts,
  askDelete,
  onClose,
}: Props) {
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const add = () => {
    if (!name.trim() || accounts.length >= 3) return;
    updateAccounts([...accounts, { id: uid(), name: name.trim() }]);
    setName("");
  };
  const saveEdit = () => {
    if (!editName.trim()) return;
    updateAccounts(
      accounts.map((a) =>
        a.id === editId ? { ...a, name: editName.trim() } : a,
      ),
    );
    setEditId(null);
  };
  const usage = (id: string): number =>
    dailyMenus.filter((d) => d.accountId === id).length +
    footage.filter((f) => f.accountId === id).length +
    content.filter((c) => c.accountId === id).length +
    calendar.filter((c) => c.accountId === id).length;

  return (
    <Modal
      title="Kelola Akun"
      subtitle="Satu user bisa handle hingga 3 akun. Tiap akun punya tab Posting Calendar sendiri."
      onClose={onClose}
    >
      <div className="acc-list">
        {accounts.length === 0 && (
          <p className="muted-line">
            Belum ada akun. Tambahkan akun pertama untuk mulai.
          </p>
        )}
        {accounts.map((a, i) => (
          <div className="acc-row" key={a.id}>
            <span className="acc-badge">{i + 1}</span>
            {editId === a.id ? (
              <input
                className="input"
                value={editName}
                autoFocus
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit()}
              />
            ) : (
              <div className="acc-row-main">
                <strong>{a.name}</strong>
                <span className="acc-usage">{usage(a.id)} entri terhubung</span>
              </div>
            )}
            {editId === a.id ? (
              <button className="btn btn-sm btn-accent" onClick={saveEdit}>
                Simpan
              </button>
            ) : (
              <>
                <button
                  className="icon-btn"
                  onClick={() => {
                    setEditId(a.id);
                    setEditName(a.name);
                  }}
                >
                  <IconEdit size={15} />
                </button>
                <button
                  className="icon-btn danger"
                  onClick={() =>
                    askDelete(
                      `Hapus akun "${a.name}"? Entri yang terhubung tidak ikut terhapus tetapi akan kehilangan label akun.`,
                      () =>
                        updateAccounts(accounts.filter((x) => x.id !== a.id)),
                    )
                  }
                >
                  <IconTrash size={15} />
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      {accounts.length < 3 ? (
        <div className="acc-add">
          <input
            className="input"
            placeholder="Nama akun baru — mis. SRC Kreasi"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <button className="btn btn-accent" onClick={add}>
            <IconPlus size={16} /> Tambah
          </button>
        </div>
      ) : (
        <p className="muted-line" style={{ marginTop: 16 }}>
          Batas maksimal 3 akun sudah tercapai.
        </p>
      )}
    </Modal>
  );
}
