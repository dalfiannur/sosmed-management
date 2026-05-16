import { useEffect, useMemo, useState } from "react";
import { Field, Modal } from "./primitives";
import {
  IconCheck,
  IconChevron,
  IconDownload,
  IconEdit,
  IconLink,
  IconPlus,
  IconTrash,
  IconUser,
} from "./icons";
import { downloadCSV, fmtDate, todayISO, uid } from "../utils";
import { CONTENT_TYPES, MONTHS_ID } from "../constants";
import type {
  Account,
  AskDelete,
  CalendarEntry,
  ContentItem,
  Draft,
} from "../types";

interface Props {
  accounts: Account[];
  calendar: CalendarEntry[];
  content: ContentItem[];
  accName: (id: string) => string;
  updateCalendar: (next: CalendarEntry[]) => void;
  askDelete: AskDelete;
  openAccounts: () => void;
}

interface Ym {
  y: number;
  m: number;
}

export default function CalendarView({
  accounts,
  calendar,
  content,
  accName,
  updateCalendar,
  askDelete,
  openAccounts,
}: Props) {
  const [accId, setAccId] = useState<string>(accounts[0]?.id || "");
  const now = new Date();
  const [ym, setYm] = useState<Ym>({ y: now.getFullYear(), m: now.getMonth() });
  const [dayModal, setDayModal] = useState<string | null>(null);
  const [editEntry, setEditEntry] = useState<CalendarEntry | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!accId && accounts[0]) setAccId(accounts[0].id);
  }, [accounts, accId]);

  const monthEntries = useMemo(
    () => calendar.filter((c) => c.accountId === accId),
    [calendar, accId],
  );
  const byDate = useMemo(() => {
    const g: Record<string, CalendarEntry[]> = {};
    monthEntries.forEach((c) => {
      (g[c.date] = g[c.date] || []).push(c);
    });
    return g;
  }, [monthEntries]);

  const grid = useMemo<(string | null)[]>(() => {
    const first = new Date(ym.y, ym.m, 1);
    let startDow = first.getDay();
    startDow = (startDow + 6) % 7;
    const daysInMonth = new Date(ym.y, ym.m + 1, 0).getDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(
        `${ym.y}-${String(ym.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
      );
    }
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [ym]);

  const shiftMonth = (delta: number) => {
    let m = ym.m + delta,
      y = ym.y;
    if (m < 0) {
      m = 11;
      y--;
    }
    if (m > 11) {
      m = 0;
      y++;
    }
    setYm({ y, m });
  };

  const saveEntry = (data: Draft<CalendarEntry>) => {
    if (data.id) {
      const id = data.id;
      updateCalendar(
        calendar.map((c) => (c.id === id ? ({ ...data, id } as CalendarEntry) : c)),
      );
    } else {
      const created: CalendarEntry = {
        ...data,
        id: uid(),
        createdAt: Date.now(),
      };
      updateCalendar([...calendar, created]);
    }
    setShowForm(false);
    setEditEntry(null);
  };
  const removeEntry = (e: CalendarEntry) =>
    askDelete(
      `Hapus jadwal "${e.format}"${e.title ? ` — ${e.title}` : ""}?`,
      () => updateCalendar(calendar.filter((x) => x.id !== e.id)),
    );

  const exportCSV = () => {
    const rows = [
      [
        "Tanggal",
        "Akun",
        "Format",
        "Judul Post",
        "Link Konten",
        "Caption",
        "Jam Posting",
        "Status",
      ],
    ];
    monthEntries
      .slice()
      .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
      .forEach((c) => {
        rows.push([
          c.date,
          accName(c.accountId),
          c.format,
          c.title || "",
          c.contentLink || "",
          c.caption || "",
          c.scheduleTime || "",
          c.contentLink || c.scheduleTime ? "Scheduled" : "Reminder",
        ]);
      });
    downloadCSV(`posting-calendar-${accName(accId)}-${todayISO()}.csv`, rows);
  };

  const today = todayISO();

  if (!accounts.length) {
    return (
      <>
        <header className="page-head">
          <div>
            <div className="eyebrow">Eksekusi</div>
            <h1>Posting Calendar</h1>
          </div>
        </header>
        <div className="card onboard">
          <div className="onboard-mark">
            <IconUser size={26} />
          </div>
          <h3>Belum ada akun</h3>
          <p>
            Tiap akun punya tab kalender sendiri. Tambahkan akun lebih dulu.
          </p>
          <button className="btn btn-accent" onClick={openAccounts}>
            <IconPlus size={16} /> Kelola Akun
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <header className="page-head">
        <div>
          <div className="eyebrow">Eksekusi</div>
          <h1>Posting Calendar</h1>
          <p className="page-desc">
            Reminder format posting per akun. Dibuat di awal minggu, dilengkapi
            saat sesi scheduling. Kalender berjalan tanpa batas.
          </p>
        </div>
        <div className="head-actions">
          <button
            className="btn btn-ghost"
            onClick={exportCSV}
            disabled={!monthEntries.length}
          >
            <IconDownload size={16} /> CSV
          </button>
        </div>
      </header>

      <div className="seg" style={{ marginBottom: 18 }}>
        {accounts.map((a) => (
          <button
            key={a.id}
            className={accId === a.id ? "seg-btn active" : "seg-btn"}
            onClick={() => setAccId(a.id)}
          >
            {a.name}
          </button>
        ))}
      </div>

      <div className="cal-bar">
        <div className="cal-month">
          <button
            className="icon-btn"
            onClick={() => shiftMonth(-1)}
            aria-label="Bulan sebelumnya"
          >
            <span
              style={{ display: "inline-flex", transform: "rotate(180deg)" }}
            >
              <IconChevron size={16} />
            </span>
          </button>
          <h2>
            {MONTHS_ID[ym.m]} {ym.y}
          </h2>
          <button
            className="icon-btn"
            onClick={() => shiftMonth(1)}
            aria-label="Bulan berikutnya"
          >
            <IconChevron size={16} />
          </button>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setYm({ y: now.getFullYear(), m: now.getMonth() })}
          >
            Hari ini
          </button>
        </div>
        <div className="cal-legend">
          <span>
            <i className="lg-dot lg-rem" /> Reminder
          </span>
          <span>
            <i className="lg-dot lg-sch" /> Scheduled
          </span>
        </div>
      </div>

      <div className="cal-grid">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
          <div key={d} className="cal-dow">
            {d}
          </div>
        ))}
        {grid.map((iso, i) => {
          if (!iso) return <div key={i} className="cal-cell empty" />;
          const entries = byDate[iso] || [];
          const dnum = parseInt(iso.slice(8), 10);
          return (
            <div
              key={iso}
              className={"cal-cell" + (iso === today ? " today" : "")}
              onClick={() => setDayModal(iso)}
            >
              <div className="cal-date">
                <span>{dnum}</span>
                {iso === today && <em>hari ini</em>}
              </div>
              <div className="cal-entries">
                {entries.slice(0, 3).map((e) => {
                  const scheduled = e.contentLink || e.scheduleTime;
                  return (
                    <div
                      key={e.id}
                      className={"cal-pill " + (scheduled ? "sch" : "rem")}
                    >
                      {e.scheduleTime && <b>{e.scheduleTime}</b>}
                      {e.format}
                    </div>
                  );
                })}
                {entries.length > 3 && (
                  <div className="cal-more">+{entries.length - 3} lagi</div>
                )}
              </div>
              {entries.length === 0 && (
                <div className="cal-add-hint">+ jadwal</div>
              )}
            </div>
          );
        })}
      </div>

      {dayModal && (
        <Modal
          title={fmtDate(dayModal)}
          subtitle={`Posting Calendar — ${accName(accId)}`}
          onClose={() => setDayModal(null)}
        >
          <div className="day-entries">
            {(byDate[dayModal] || []).length === 0 && (
              <p className="muted-line">Belum ada jadwal di tanggal ini.</p>
            )}
            {(byDate[dayModal] || []).map((e) => {
              const scheduled = e.contentLink || e.scheduleTime;
              return (
                <div key={e.id} className="de-row">
                  <div className={"de-tag " + (scheduled ? "sch" : "rem")}>
                    {scheduled ? "Scheduled" : "Reminder"}
                  </div>
                  <div className="de-main">
                    <div className="de-top">
                      <strong>{e.format}</strong>
                      {e.scheduleTime && (
                        <span className="de-time">{e.scheduleTime}</span>
                      )}
                    </div>
                    {e.title && <div className="de-title">{e.title}</div>}
                    {e.caption && <p className="de-caption">{e.caption}</p>}
                    {e.contentLink && (
                      <a
                        className="dm-link"
                        href={e.contentLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <IconLink size={13} /> Link Bank Konten
                      </a>
                    )}
                  </div>
                  <div className="de-actions">
                    <button
                      className="icon-btn"
                      onClick={() => {
                        setEditEntry(e);
                        setShowForm(true);
                      }}
                    >
                      <IconEdit size={15} />
                    </button>
                    <button
                      className="icon-btn danger"
                      onClick={() => removeEntry(e)}
                    >
                      <IconTrash size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            className="btn btn-accent full"
            onClick={() => {
              setEditEntry(null);
              setShowForm(true);
            }}
          >
            <IconPlus size={16} /> Add New Post
          </button>
        </Modal>
      )}

      {showForm && (
        <CalendarForm
          date={editEntry?.date || dayModal}
          accId={accId}
          initial={editEntry}
          content={content}
          onSave={saveEntry}
          onClose={() => {
            setShowForm(false);
            setEditEntry(null);
          }}
        />
      )}
    </>
  );
}

interface CalendarFormProps {
  date: string | null;
  accId: string;
  initial: CalendarEntry | null;
  content: ContentItem[];
  onSave: (data: Draft<CalendarEntry>) => void;
  onClose: () => void;
}

function CalendarForm({
  date,
  accId,
  initial,
  content,
  onSave,
  onClose,
}: CalendarFormProps) {
  const [format, setFormat] = useState(initial?.format || "");
  const [d, setD] = useState(initial?.date || date || todayISO());
  const [title, setTitle] = useState(initial?.title || "");
  const [contentLink, setContentLink] = useState(initial?.contentLink || "");
  const [caption, setCaption] = useState(initial?.caption || "");
  const [scheduleTime, setScheduleTime] = useState(initial?.scheduleTime || "");
  const [err, setErr] = useState("");

  const availContent = content.filter((c) => c.accountId === accId);

  const submit = () => {
    if (!format.trim())
      return setErr("Format posting wajib diisi (mis. Reels, Carousel).");
    onSave({
      id: initial?.id,
      accountId: accId,
      date: d,
      format: format.trim(),
      title: title.trim(),
      contentLink: contentLink.trim(),
      caption: caption.trim(),
      scheduleTime,
      createdAt: initial?.createdAt,
    });
  };

  return (
    <Modal
      title={initial ? "Edit Jadwal Posting" : "Add New Post"}
      subtitle="Awal minggu cukup isi Format. Saat sesi scheduling, lengkapi link konten, caption & jam."
      onClose={onClose}
    >
      <div className="form-grid-2">
        <Field label="Tanggal">
          <input
            className="input"
            type="date"
            value={d}
            onChange={(e) => setD(e.target.value)}
          />
        </Field>
        <Field label="Format Posting">
          <input
            className="input"
            list="fmt-list"
            placeholder="Reels / Carousel / Single Post"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          />
          <datalist id="fmt-list">
            {CONTENT_TYPES.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </Field>
      </div>

      <div className="form-divider">
        <span>Detail scheduling — opsional di awal minggu</span>
      </div>

      <Field label="Judul Post / Dokumentasi">
        <input
          className="input"
          placeholder="mis. Promo Lebaran — hari ke-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </Field>

      <Field label="Link Bank Konten">
        {availContent.length > 0 && (
          <select
            className="select"
            style={{ marginBottom: 8 }}
            value=""
            onChange={(e) => e.target.value && setContentLink(e.target.value)}
          >
            <option value="">— pilih dari Bank Content —</option>
            {availContent.map((c) => (
              <option key={c.id} value={c.link}>
                {c.postingId} · {c.title} ({c.contentType})
              </option>
            ))}
          </select>
        )}
        <input
          className="input"
          placeholder="https://drive.google.com/…"
          value={contentLink}
          onChange={(e) => setContentLink(e.target.value)}
        />
      </Field>

      <div className="form-grid-2">
        <Field label="Jam Posting">
          <input
            className="input"
            type="time"
            value={scheduleTime}
            onChange={(e) => setScheduleTime(e.target.value)}
          />
        </Field>
        <div />
      </div>

      <Field label="Caption">
        <textarea
          className="textarea"
          rows={3}
          placeholder="Caption postingan…"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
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
