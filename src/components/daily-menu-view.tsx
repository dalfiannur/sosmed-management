import { useMemo, useState } from "react";
import { Empty, Field, Modal, TypeTag } from "./primitives";
import {
  IconCalendar,
  IconCheck,
  IconChevron,
  IconClose,
  IconDownload,
  IconEdit,
  IconFilm,
  IconFolder,
  IconGrid,
  IconLayers,
  IconLink,
  IconLock,
  IconPlus,
  IconTrash,
  IconUser,
} from "./icons";
import { downloadCSV, fmtDate, nextCode, todayISO, uid } from "../utils";
import { CATEGORY_TO_CONTENT, TYPE_META } from "../constants";
import type {
  Account,
  AskDelete,
  Category,
  CategoryType,
  ContentItem,
  ContentType,
  DailyMenu,
  Draft,
  Footage,
} from "../types";

interface Props {
  accounts: Account[];
  categories: Category[];
  dailyMenus: DailyMenu[];
  footage: Footage[];
  content: ContentItem[];
  accName: (id: string) => string;
  catType: (name: string) => CategoryType;
  updateDaily: (next: DailyMenu[]) => void;
  updateFootage: (next: Footage[]) => void;
  updateContent: (next: ContentItem[]) => void;
  updateCategories: (next: Category[]) => void;
  askDelete: AskDelete;
  openAccounts: () => void;
}

type StatusFilter = "all" | "open" | "closed";

export default function DailyMenuView({
  accounts,
  categories,
  dailyMenus,
  footage,
  content,
  accName,
  catType,
  updateDaily,
  updateFootage,
  updateContent,
  updateCategories,
  askDelete,
  openAccounts,
}: Props) {
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<DailyMenu | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [fAcc, setFAcc] = useState<string>("all");
  const [fStatus, setFStatus] = useState<StatusFilter>("all");

  const filtered = useMemo(() => {
    return dailyMenus
      .filter((d) => (fAcc === "all" ? true : d.accountId === fAcc))
      .filter((d) =>
        fStatus === "all" ? true : fStatus === "open" ? !d.closed : d.closed,
      )
      .slice()
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }, [dailyMenus, fAcc, fStatus]);

  const groups = useMemo<[string, DailyMenu[]][]>(() => {
    const g: Record<string, DailyMenu[]> = {};
    filtered.forEach((d) => {
      const k = d.date || "tanpa-tanggal";
      (g[k] = g[k] || []).push(d);
    });
    return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  const save = (data: Draft<DailyMenu>) => {
    if (data.id) {
      const id = data.id;
      updateDaily(
        dailyMenus.map((d) => (d.id === id ? ({ ...data, id } as DailyMenu) : d)),
      );
    } else {
      const created: DailyMenu = {
        ...data,
        id: uid(),
        createdAt: Date.now(),
      };
      updateDaily([...dailyMenus, created]);
    }
    setShowForm(false);
    setEditItem(null);
  };

  const remove = (d: DailyMenu) => {
    askDelete(
      `Hapus Daily Menu "${d.title}"? Item Bank Footage / Bank Content yang terhubung tidak ikut terhapus.`,
      () => {
        updateDaily(dailyMenus.filter((x) => x.id !== d.id));
      },
    );
  };
  const toggleClose = (d: DailyMenu) =>
    updateDaily(
      dailyMenus.map((x) => (x.id === d.id ? { ...x, closed: !x.closed } : x)),
    );

  const exportCSV = () => {
    const rows: string[][] = [
      ["Tanggal", "Kategori", "Tipe", "Akun", "Judul", "Link Brief", "Status"],
    ];
    filtered.forEach((d) => {
      rows.push([
        d.date,
        d.category,
        TYPE_META[catType(d.category)].label,
        accName(d.accountId),
        d.title,
        d.briefLink || "",
        d.closed ? "Closed" : "Open",
      ]);
    });
    downloadCSV(`daily-menu-${todayISO()}.csv`, rows);
  };

  return (
    <>
      <header className="page-head">
        <div>
          <div className="eyebrow">Perencanaan</div>
          <h1>Daily Menu</h1>
          <p className="page-desc">
            Sentral perencanaan. Apa pun yang dibuat di sini mengalir ke Posting
            Calendar, Bank Footage, dan Bank Content.
          </p>
        </div>
        <div className="head-actions">
          <button
            className="btn btn-ghost"
            onClick={exportCSV}
            disabled={!filtered.length}
          >
            <IconDownload size={16} /> CSV
          </button>
          <button
            className="btn btn-accent"
            onClick={() => {
              if (!accounts.length) return openAccounts();
              setEditItem(null);
              setShowForm(true);
            }}
          >
            <IconPlus size={16} /> Add New Menu
          </button>
        </div>
      </header>

      {!accounts.length ? (
        <div className="card onboard">
          <div className="onboard-mark">
            <IconUser size={26} />
          </div>
          <h3>Tambahkan akun dulu</h3>
          <p>
            Daily Menu butuh minimal satu akun. Tiap akun otomatis punya tab di
            Posting Calendar.
          </p>
          <button className="btn btn-accent" onClick={openAccounts}>
            <IconPlus size={16} /> Kelola Akun
          </button>
        </div>
      ) : (
        <>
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
            <div className="seg">
              {(
                [
                  ["all", "Semua"],
                  ["open", "Open"],
                  ["closed", "Closed"],
                ] as const
              ).map(([v, l]) => (
                <button
                  key={v}
                  className={fStatus === v ? "seg-btn active" : "seg-btn"}
                  onClick={() => setFStatus(v)}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {!groups.length ? (
            <Empty
              icon={<IconCalendar size={26} />}
              title="Belum ada Daily Menu"
              text="Klik “Add New Menu” untuk menjadwalkan sesi pertama — Bank Footage Day, Reels Batch Day, dan seterusnya."
            />
          ) : (
            <div className="day-groups">
              {groups.map(([date, items]) => (
                <section key={date} className="day-group">
                  <div className="day-group-head">
                    <span className="day-dot" />
                    {date === "tanpa-tanggal" ? "Tanpa tanggal" : fmtDate(date)}
                    <span className="day-group-count">{items.length} menu</span>
                  </div>
                  <div className="dm-list">
                    {items.map((d) => {
                      const t = catType(d.category);
                      const linkedFootage = footage.filter(
                        (f) => f.dailyMenuId === d.id,
                      );
                      const linkedContent = content.filter(
                        (c) => c.dailyMenuId === d.id,
                      );
                      const isExp = expanded === d.id;
                      return (
                        <article
                          key={d.id}
                          className={"dm-card" + (d.closed ? " is-closed" : "")}
                        >
                          <div
                            className="dm-card-main"
                            onClick={() => setExpanded(isExp ? null : d.id)}
                          >
                            <div className={"dm-chev" + (isExp ? " open" : "")}>
                              <IconChevron size={16} />
                            </div>
                            <div className="dm-card-body">
                              <div className="dm-card-top">
                                <TypeTag type={t} />
                                <span className="dm-cat">{d.category}</span>
                                {d.closed && (
                                  <span className="closed-pill">
                                    <IconLock size={11} /> Closed
                                  </span>
                                )}
                              </div>
                              <h4 className="dm-title">{d.title}</h4>
                              <div className="dm-meta">
                                <span className="dm-acc">
                                  <IconUser size={13} /> {accName(d.accountId)}
                                </span>
                                {d.briefLink && (
                                  <a
                                    className="dm-link"
                                    href={d.briefLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <IconLink size={13} /> Brief / Dokumen
                                  </a>
                                )}
                                {t === "footage" && (
                                  <span className="dm-count">
                                    {linkedFootage.length} footage
                                  </span>
                                )}
                                {t === "content" && (
                                  <span className="dm-count">
                                    {linkedContent.length} konten
                                  </span>
                                )}
                              </div>
                            </div>
                            <div
                              className="dm-card-actions"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                className="icon-btn"
                                title={
                                  d.closed ? "Buka kembali" : "Closing menu"
                                }
                                onClick={() => toggleClose(d)}
                              >
                                {d.closed ? (
                                  <IconChevron size={15} />
                                ) : (
                                  <IconLock size={15} />
                                )}
                              </button>
                              <button
                                className="icon-btn"
                                onClick={() => {
                                  setEditItem(d);
                                  setShowForm(true);
                                }}
                              >
                                <IconEdit size={15} />
                              </button>
                              <button
                                className="icon-btn danger"
                                onClick={() => remove(d)}
                              >
                                <IconTrash size={15} />
                              </button>
                            </div>
                          </div>

                          {isExp && (
                            <div className="dm-expand">
                              {t === "footage" && (
                                <LinkedItems
                                  kind="footage"
                                  daily={d}
                                  items={linkedFootage}
                                  allItems={footage}
                                  updateItems={updateFootage}
                                  askDelete={askDelete}
                                />
                              )}
                              {t === "content" && (
                                <LinkedItems
                                  kind="content"
                                  daily={d}
                                  items={linkedContent}
                                  allItems={content}
                                  updateItems={updateContent}
                                  askDelete={askDelete}
                                />
                              )}
                              {t === "posting" && (
                                <div className="dm-hint">
                                  <IconGrid size={16} />
                                  <span>
                                    Sesi <strong>Revision + Posting</strong>.
                                    Buka tab <strong>Posting Calendar</strong>{" "}
                                    untuk menjadwalkan postingan akun{" "}
                                    <strong>{accName(d.accountId)}</strong>.
                                  </span>
                                </div>
                              )}
                              {t === "general" && (
                                <div className="dm-hint">
                                  <IconCalendar size={16} />
                                  <span>
                                    Kategori umum. Detail lengkap ada di link
                                    brief / dokumen menu hari ini.
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </>
      )}

      {showForm && (
        <DailyMenuForm
          accounts={accounts}
          categories={categories}
          updateCategories={updateCategories}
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

interface DailyMenuFormProps {
  accounts: Account[];
  categories: Category[];
  updateCategories: (next: Category[]) => void;
  initial: DailyMenu | null;
  onSave: (data: Draft<DailyMenu>) => void;
  onClose: () => void;
}

function DailyMenuForm({
  accounts,
  categories,
  updateCategories,
  initial,
  onSave,
  onClose,
}: DailyMenuFormProps) {
  const [category, setCategory] = useState<string>(
    initial?.category || categories[0]?.name || "",
  );
  const [accountId, setAccountId] = useState<string>(
    initial?.accountId || accounts[0]?.id || "",
  );
  const [title, setTitle] = useState(initial?.title || "");
  const [briefLink, setBriefLink] = useState(initial?.briefLink || "");
  const [date, setDate] = useState(initial?.date || todayISO());
  const [addingCat, setAddingCat] = useState(false);
  const [newCat, setNewCat] = useState("");
  const [newCatType, setNewCatType] = useState<CategoryType>("content");
  const [err, setErr] = useState("");

  const commitCat = () => {
    const n = newCat.trim();
    if (!n) return;
    if (categories.some((c) => c.name.toLowerCase() === n.toLowerCase())) {
      setCategory(n);
      setAddingCat(false);
      setNewCat("");
      return;
    }
    const next = [...categories, { name: n, type: newCatType }];
    updateCategories(next);
    setCategory(n);
    setAddingCat(false);
    setNewCat("");
  };

  const submit = () => {
    if (!title.trim()) return setErr("Judul Daily Menu wajib diisi.");
    if (!accountId) return setErr("Pilih akun terlebih dulu.");
    if (!category) return setErr("Pilih kategori.");
    const draft: Draft<DailyMenu> = {
      id: initial?.id,
      category,
      accountId,
      title: title.trim(),
      briefLink: briefLink.trim(),
      date,
      closed: initial?.closed || false,
      createdAt: initial?.createdAt,
    };
    onSave(draft);
  };

  return (
    <Modal
      title={initial ? "Edit Daily Menu" : "Add New Menu"}
      subtitle="Dibuat sebelum tanggal berjalan — ini sentral segalanya."
      onClose={onClose}
    >
      <Field label="Kategori">
        {!addingCat ? (
          <div className="cat-pick">
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} · {TYPE_META[c.type].label}
                </option>
              ))}
            </select>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setAddingCat(true)}
            >
              <IconPlus size={14} /> Kategori
            </button>
          </div>
        ) : (
          <div className="cat-new">
            <input
              className="input"
              placeholder="Nama kategori baru"
              value={newCat}
              autoFocus
              onChange={(e) => setNewCat(e.target.value)}
            />
            <select
              className="select"
              value={newCatType}
              onChange={(e) => setNewCatType(e.target.value as CategoryType)}
            >
              <option value="footage">Tipe: Footage</option>
              <option value="content">Tipe: Konten</option>
              <option value="posting">Tipe: Posting</option>
              <option value="general">Tipe: Umum</option>
            </select>
            <button className="btn btn-accent btn-sm" onClick={commitCat}>
              Simpan
            </button>
            <button className="icon-btn" onClick={() => setAddingCat(false)}>
              <IconClose size={15} />
            </button>
          </div>
        )}
      </Field>

      <div className="form-grid-2">
        <Field label="Pilih Akun">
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
        <Field label="Tanggal">
          <input
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
      </div>

      <Field label="Judul Daily Menu">
        <input
          className="input"
          placeholder="mis. Batch footage produk Mei — set studio"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </Field>

      <Field label="Link Drive — Brief / Dokumen" hint="(opsional)">
        <input
          className="input"
          placeholder="https://drive.google.com/…"
          value={briefLink}
          onChange={(e) => setBriefLink(e.target.value)}
        />
      </Field>

      {err && <p className="form-err">{err}</p>}

      <div className="row-end">
        <button className="btn btn-ghost" onClick={onClose}>
          Batal
        </button>
        <button className="btn btn-accent" onClick={submit}>
          <IconCheck size={16} /> {initial ? "Simpan Perubahan" : "Submit"}
        </button>
      </div>
    </Modal>
  );
}

type FootageLinkedProps = {
  kind: "footage";
  daily: DailyMenu;
  items: Footage[];
  allItems: Footage[];
  updateItems: (next: Footage[]) => void;
  askDelete: AskDelete;
};

type ContentLinkedProps = {
  kind: "content";
  daily: DailyMenu;
  items: ContentItem[];
  allItems: ContentItem[];
  updateItems: (next: ContentItem[]) => void;
  askDelete: AskDelete;
};

type LinkedItemsProps = FootageLinkedProps | ContentLinkedProps;

function LinkedItems(props: LinkedItemsProps) {
  const { kind, daily, items, askDelete } = props;
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const isFootage = kind === "footage";

  const add = () => {
    if (!title.trim() || !link.trim()) return;
    const baseFields = {
      id: uid(),
      dailyMenuId: daily.id,
      accountId: daily.accountId,
      title: title.trim(),
      link: link.trim(),
      used: false,
      createdAt: Date.now(),
    };
    if (props.kind === "footage") {
      const code = nextCode(props.allItems, "footageId", "FTG-");
      const created: Footage = { ...baseFields, footageId: code };
      props.updateItems([...props.allItems, created]);
    } else {
      const code = nextCode(props.allItems, "postingId", "PST-");
      const contentType =
        (CATEGORY_TO_CONTENT[daily.category] as ContentType | undefined) ??
        ("Konten" as unknown as ContentType);
      const created: ContentItem = {
        ...baseFields,
        postingId: code,
        contentType,
        posted: false,
      };
      props.updateItems([...props.allItems, created]);
    }
    setTitle("");
    setLink("");
  };

  const removeItem = (it: Footage | ContentItem) =>
    askDelete(`Hapus item "${it.title}"?`, () => {
      if (props.kind === "footage") {
        props.updateItems(props.allItems.filter((x) => x.id !== it.id));
      } else {
        props.updateItems(props.allItems.filter((x) => x.id !== it.id));
      }
    });
  const toggleUsed = (it: Footage | ContentItem) => {
    if (props.kind === "footage") {
      props.updateItems(
        props.allItems.map((x) =>
          x.id === it.id ? { ...x, used: !x.used } : x,
        ),
      );
    } else {
      props.updateItems(
        props.allItems.map((x) =>
          x.id === it.id ? { ...x, used: !x.used } : x,
        ),
      );
    }
  };

  return (
    <div className="linked">
      <div className="linked-head">
        {isFootage ? <IconFilm size={15} /> : <IconLayers size={15} />}
        <strong>
          {isFootage ? "Bank Footage" : "Bank Content"} dari menu ini
        </strong>
        <span className="linked-count">{items.length} item</span>
      </div>

      {items.length > 0 && (
        <div className="linked-list">
          {items.map((it) => (
            <div
              className={"linked-row" + (it.used ? " used" : "")}
              key={it.id}
            >
              <code className="code-chip">
                {isFootage
                  ? (it as Footage).footageId
                  : (it as ContentItem).postingId}
              </code>
              <div className="linked-row-main">
                <span className="linked-title">
                  {isFootage && <IconFolder size={13} />}
                  {it.title}
                </span>
                {!isFootage && (
                  <span className="ct-chip">
                    {(it as ContentItem).contentType}
                  </span>
                )}
              </div>
              <a
                className="mini-link"
                href={it.link}
                target="_blank"
                rel="noreferrer"
              >
                <IconLink size={13} />
              </a>
              <button
                className={"flag-btn" + (it.used ? " on" : "")}
                onClick={() => toggleUsed(it)}
                title="Tandai sudah digunakan"
              >
                {it.used ? "Sudah dipakai" : "Tandai dipakai"}
              </button>
              <button
                className="icon-btn danger sm"
                onClick={() => removeItem(it)}
              >
                <IconTrash size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="linked-add">
        <input
          className="input"
          placeholder={
            isFootage ? "Title — kategori / shotlist" : "Title — judul konten"
          }
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input"
          placeholder={
            isFootage ? "Link folder Drive" : "Link file hasil output"
          }
          value={link}
          onChange={(e) => setLink(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button className="btn btn-dark btn-sm" onClick={add}>
          <IconPlus size={14} /> {isFootage ? "Footage" : "Konten"}
        </button>
      </div>
      <p className="linked-note">
        {isFootage
          ? "Tiap footage berupa folder per topik — sistem memberi FOOTAGE ID otomatis."
          : "Tiap konten berupa file siap post — sistem memberi POSTING ID otomatis."}
      </p>
    </div>
  );
}
