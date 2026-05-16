import { useMemo, useState } from "react";
import { Empty } from "./primitives";
import {
  IconEdit,
  IconFilm,
  IconFolder,
  IconLink,
  IconPlus,
  IconTrash,
  IconUser,
} from "./icons";
import { fmtDateShort, nextCode, uid } from "../utils";
import BankItemForm from "./bank-item-form";
import type {
  Account,
  AskDelete,
  DailyMenu,
  Draft,
  Footage,
} from "../types";

interface Props {
  accounts: Account[];
  footage: Footage[];
  dailyMenus: DailyMenu[];
  accName: (id: string) => string;
  updateFootage: (next: Footage[]) => void;
  askDelete: AskDelete;
  openAccounts: () => void;
}

type AccFilter = string;
type UsedFilter = "all" | "used" | "unused";

export default function FootageView({
  accounts,
  footage,
  dailyMenus,
  accName,
  updateFootage,
  askDelete,
  openAccounts,
}: Props) {
  const [fAcc, setFAcc] = useState<AccFilter>("all");
  const [fUsed, setFUsed] = useState<UsedFilter>("all");
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Footage | null>(null);

  const dmDate = (id: string | null): string | null => {
    if (!id) return null;
    const dm = dailyMenus.find((d) => d.id === id);
    return dm ? dm.date : null;
  };

  const list = useMemo(() => {
    return footage
      .filter((f) => (fAcc === "all" ? true : f.accountId === fAcc))
      .filter((f) =>
        fUsed === "all" ? true : fUsed === "used" ? f.used : !f.used,
      )
      .filter((f) =>
        q
          ? (f.title + " " + (f.footageId || ""))
              .toLowerCase()
              .includes(q.toLowerCase())
          : true,
      )
      .slice()
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [footage, fAcc, fUsed, q]);

  const total = footage.length;
  const usedCount = footage.filter((f) => f.used).length;

  const save = (data: Draft<Footage>) => {
    if (data.id) {
      const id = data.id;
      updateFootage(footage.map((f) => (f.id === id ? ({ ...data, id } as Footage) : f)));
    } else {
      const code = nextCode(footage, "footageId", "FTG-");
      const created: Footage = {
        ...data,
        id: uid(),
        footageId: code,
        createdAt: Date.now(),
      };
      updateFootage([...footage, created]);
    }
    setShowForm(false);
    setEditItem(null);
  };
  const remove = (f: Footage) =>
    askDelete(`Hapus footage "${f.title}" (${f.footageId})?`, () =>
      updateFootage(footage.filter((x) => x.id !== f.id)),
    );
  const toggleUsed = (f: Footage) =>
    updateFootage(
      footage.map((x) => (x.id === f.id ? { ...x, used: !x.used } : x)),
    );

  return (
    <>
      <header className="page-head">
        <div>
          <div className="eyebrow">Database</div>
          <h1>Bank Footage</h1>
          <p className="page-desc">
            Kumpulan footage hasil Bank Footage Day. Tiap footage berupa folder
            per topik dengan FOOTAGE ID.
          </p>
        </div>
        <div className="head-actions">
          <button
            className="btn btn-accent"
            onClick={() => {
              if (!accounts.length) return openAccounts();
              setEditItem(null);
              setShowForm(true);
            }}
          >
            <IconPlus size={16} /> Tambah Footage
          </button>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-card">
          <span className="stat-num">{total}</span>
          <span className="stat-label">Total folder footage</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{total - usedCount}</span>
          <span className="stat-label">Belum digunakan</span>
        </div>
        <div className="stat-card muted">
          <span className="stat-num">{usedCount}</span>
          <span className="stat-label">Sudah digunakan</span>
        </div>
      </div>

      <div className="filter-bar">
        <div className="seg">
          <button
            className={fAcc === "all" ? "seg-btn active" : "seg-btn"}
            onClick={() => setFAcc("all")}
          >
            Semua Akun
          </button>
          {accounts.map((a) => (
            <button
              key={a.id}
              className={fAcc === a.id ? "seg-btn active" : "seg-btn"}
              onClick={() => setFAcc(a.id)}
            >
              {a.name}
            </button>
          ))}
        </div>
        <div className="filter-right">
          <div className="seg">
            {(
              [
                ["all", "Semua"],
                ["unused", "Belum dipakai"],
                ["used", "Sudah dipakai"],
              ] as const
            ).map(([v, l]) => (
              <button
                key={v}
                className={fUsed === v ? "seg-btn active" : "seg-btn"}
                onClick={() => setFUsed(v)}
              >
                {l}
              </button>
            ))}
          </div>
          <input
            className="input search"
            placeholder="Cari footage / ID…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>

      {!list.length ? (
        <Empty
          icon={<IconFilm size={26} />}
          title="Belum ada footage"
          text="Footage masuk dari sesi Bank Footage Day di Daily Menu, atau tambah langsung di sini."
        />
      ) : (
        <div className="bank-grid">
          {list.map((f) => (
            <article
              key={f.id}
              className={"bank-card" + (f.used ? " used" : "")}
            >
              <div className="bank-card-head">
                <code className="code-chip">{f.footageId}</code>
                {f.used && <span className="used-tag">Sudah digunakan</span>}
              </div>
              <div className="bank-card-title">
                <IconFolder size={16} />
                {f.title}
              </div>
              <div className="bank-card-meta">
                <span>
                  <IconUser size={12} /> {accName(f.accountId)}
                </span>
                {dmDate(f.dailyMenuId) && (
                  <span>· {fmtDateShort(dmDate(f.dailyMenuId))}</span>
                )}
                {!f.dailyMenuId && (
                  <span className="src-manual">· input manual</span>
                )}
              </div>
              <div className="bank-card-foot">
                <a
                  className="btn btn-ghost btn-sm"
                  href={f.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <IconLink size={14} /> Buka folder
                </a>
                <div className="bank-card-actions">
                  <button
                    className={"flag-btn" + (f.used ? " on" : "")}
                    onClick={() => toggleUsed(f)}
                  >
                    {f.used ? "✓ dipakai" : "tandai dipakai"}
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      setEditItem(f);
                      setShowForm(true);
                    }}
                  >
                    <IconEdit size={14} />
                  </button>
                  <button className="icon-btn danger" onClick={() => remove(f)}>
                    <IconTrash size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {showForm && (
        <BankItemForm
          kind="footage"
          accounts={accounts}
          initial={editItem}
          onSave={save}
          onClose={() => {
            setShowForm(false);
            setEditItem(null);
          }}
        />
      )}
    </>
  );
}
