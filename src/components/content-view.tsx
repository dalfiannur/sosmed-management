import { useMemo, useState } from "react";
import { Empty } from "./primitives";
import {
  IconEdit,
  IconLayers,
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
  ContentItem,
  DailyMenu,
  Draft,
} from "../types";

interface Props {
  accounts: Account[];
  content: ContentItem[];
  dailyMenus: DailyMenu[];
  accName: (id: string) => string;
  updateContent: (next: ContentItem[]) => void;
  askDelete: AskDelete;
  openAccounts: () => void;
}

type Tab = "belum" | "sudah";

export default function ContentView({
  accounts,
  content,
  dailyMenus,
  accName,
  updateContent,
  askDelete,
  openAccounts,
}: Props) {
  const [fAcc, setFAcc] = useState<string>("all");
  const [tab, setTab] = useState<Tab>("belum");
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<ContentItem | null>(null);

  const dmDate = (id: string | null): string | null => {
    if (!id) return null;
    const dm = dailyMenus.find((d) => d.id === id);
    return dm ? dm.date : null;
  };

  const scoped = useMemo(
    () => content.filter((c) => (fAcc === "all" ? true : c.accountId === fAcc)),
    [content, fAcc],
  );
  const total = scoped.length;
  const postedCount = scoped.filter((c) => c.posted).length;
  const usedCount = scoped.filter((c) => c.used).length;

  const list = useMemo(() => {
    return scoped
      .filter((c) => (tab === "belum" ? !c.posted : c.posted))
      .filter((c) =>
        q
          ? (c.title + " " + (c.postingId || ""))
              .toLowerCase()
              .includes(q.toLowerCase())
          : true,
      )
      .slice()
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [scoped, tab, q]);

  const byType = useMemo(() => {
    const g: Record<string, number> = {};
    scoped.forEach((c) => {
      g[c.contentType] = (g[c.contentType] || 0) + 1;
    });
    return g;
  }, [scoped]);

  const save = (data: Draft<ContentItem>) => {
    if (data.id) {
      const id = data.id;
      updateContent(
        content.map((c) => (c.id === id ? ({ ...data, id } as ContentItem) : c)),
      );
    } else {
      const code = nextCode(content, "postingId", "PST-");
      const created: ContentItem = {
        ...data,
        id: uid(),
        postingId: code,
        createdAt: Date.now(),
      };
      updateContent([...content, created]);
    }
    setShowForm(false);
    setEditItem(null);
  };
  const remove = (c: ContentItem) =>
    askDelete(`Hapus konten "${c.title}" (${c.postingId})?`, () =>
      updateContent(content.filter((x) => x.id !== c.id)),
    );
  const toggleUsed = (c: ContentItem) =>
    updateContent(
      content.map((x) => (x.id === c.id ? { ...x, used: !x.used } : x)),
    );
  const togglePosted = (c: ContentItem) =>
    updateContent(
      content.map((x) => (x.id === c.id ? { ...x, posted: !x.posted } : x)),
    );

  return (
    <>
      <header className="page-head">
        <div>
          <div className="eyebrow">Database</div>
          <h1>Bank Content</h1>
          <p className="page-desc">
            Stok konten siap post hasil sesi batch. Tiap konten berupa file
            dengan POSTING ID.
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
            <IconPlus size={16} /> Tambah Konten
          </button>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-card accent">
          <span className="stat-num">{total}</span>
          <span className="stat-label">Stok bank konten</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{total - postedCount}</span>
          <span className="stat-label">Belum diposting</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{postedCount}</span>
          <span className="stat-label">Sudah diposting</span>
        </div>
        <div className="stat-card muted">
          <span className="stat-num">{usedCount}</span>
          <span className="stat-label">Footage terpakai</span>
        </div>
      </div>

      {Object.keys(byType).length > 0 && (
        <div className="type-breakdown">
          {Object.entries(byType).map(([t, n]) => (
            <span key={t} className="tb-chip">
              {t} <b>{n}</b>
            </span>
          ))}
        </div>
      )}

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
        <input
          className="input search"
          placeholder="Cari konten / ID…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="tabs">
        <button
          className={tab === "belum" ? "tab active" : "tab"}
          onClick={() => setTab("belum")}
        >
          Belum Diposting{" "}
          <span className="tab-count">{total - postedCount}</span>
        </button>
        <button
          className={tab === "sudah" ? "tab active" : "tab"}
          onClick={() => setTab("sudah")}
        >
          Sudah Diposting <span className="tab-count">{postedCount}</span>
        </button>
      </div>

      {!list.length ? (
        <Empty
          icon={<IconLayers size={26} />}
          title={
            tab === "belum"
              ? "Belum ada stok konten"
              : "Belum ada konten terposting"
          }
          text="Konten masuk dari sesi Reels / Carousel / Single Post / Special Day Brand di Daily Menu, atau tambah langsung di sini."
        />
      ) : (
        <div className="bank-grid">
          {list.map((c) => (
            <article
              key={c.id}
              className={"bank-card" + (c.posted ? " posted" : "")}
            >
              <div className="bank-card-head">
                <code className="code-chip">{c.postingId}</code>
                <span className="ct-chip">{c.contentType}</span>
                {c.used && <span className="used-tag sm">footage dipakai</span>}
              </div>
              <div className="bank-card-title">{c.title}</div>
              <div className="bank-card-meta">
                <span>
                  <IconUser size={12} /> {accName(c.accountId)}
                </span>
                {dmDate(c.dailyMenuId) && (
                  <span>· {fmtDateShort(dmDate(c.dailyMenuId))}</span>
                )}
                {!c.dailyMenuId && (
                  <span className="src-manual">· input manual</span>
                )}
              </div>
              <div className="bank-card-foot">
                <a
                  className="btn btn-ghost btn-sm"
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <IconLink size={14} /> Buka file
                </a>
                <div className="bank-card-actions">
                  <button
                    className={"flag-btn post" + (c.posted ? " on" : "")}
                    onClick={() => togglePosted(c)}
                  >
                    {c.posted ? "✓ diposting" : "tandai posting"}
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => {
                      setEditItem(c);
                      setShowForm(true);
                    }}
                  >
                    <IconEdit size={14} />
                  </button>
                  <button className="icon-btn danger" onClick={() => remove(c)}>
                    <IconTrash size={14} />
                  </button>
                </div>
              </div>
              <button
                className={"used-toggle" + (c.used ? " on" : "")}
                onClick={() => toggleUsed(c)}
              >
                {c.used
                  ? "Tandai footage belum dipakai"
                  : "Tandai footage sudah dipakai"}
              </button>
            </article>
          ))}
        </div>
      )}

      {showForm && (
        <BankItemForm
          kind="content"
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
