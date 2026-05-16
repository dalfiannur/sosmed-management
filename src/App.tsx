import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { DEFAULT_CATEGORIES } from "./constants";
import { api } from "./api";
import StyleBlock from "./style-block";

import AccountManager from "./components/account-manager";
import CalendarView from "./components/calendar-view";
import ContentView from "./components/content-view";
import DailyMenuView from "./components/daily-menu-view";
import FootageView from "./components/footage-view";
import { Confirm } from "./components/primitives";
import {
  IconCalendar,
  IconFilm,
  IconGrid,
  IconLayers,
  IconUser,
} from "./components/icons";
import type {
  Account,
  CalendarEntry,
  Category,
  CategoryType,
  ContentItem,
  DailyMenu,
  Footage,
} from "./types";

type ViewId = "daily" | "calendar" | "footage" | "content";

interface ConfirmState {
  text: string;
  onYes: () => void;
}

const reportFail = (label: string) => (err: unknown) => {
  console.error(`Gagal menyimpan ${label}`, err);
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewId>("daily");

  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [dailyMenus, setDailyMenus] = useState<DailyMenu[]>([]);
  const [footage, setFootage] = useState<Footage[]>([]);
  const [content, setContent] = useState<ContentItem[]>([]);
  const [calendar, setCalendar] = useState<CalendarEntry[]>([]);

  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [showAccounts, setShowAccounts] = useState(false);

  useEffect(() => {
    (async () => {
      const [acc, cats, dm, ft, ct, cal] = await Promise.all([
        api.accounts.list(),
        api.categories.list(),
        api.dailyMenus.list(),
        api.footage.list(),
        api.content.list(),
        api.calendar.list(),
      ]);
      setAccounts(acc);
      setCategories(cats.length ? cats : DEFAULT_CATEGORIES);
      setDailyMenus(dm);
      setFootage(ft);
      setContent(ct);
      setCalendar(cal);
      setLoading(false);
    })().catch((err) => {
      console.error("Gagal memuat data dari server", err);
      setLoading(false);
    });
  }, []);

  const updateAccounts = (next: Account[]) => {
    setAccounts(next);
    api.accounts.replace(next).catch(reportFail("akun"));
  };
  const updateCategories = (next: Category[]) => {
    setCategories(next);
    api.categories.replace(next).catch(reportFail("kategori"));
  };
  const updateDaily = (next: DailyMenu[]) => {
    setDailyMenus(next);
    api.dailyMenus.replace(next).catch(reportFail("daily menu"));
  };
  const updateFootage = (next: Footage[]) => {
    setFootage(next);
    api.footage.replace(next).catch(reportFail("footage"));
  };
  const updateContent = (next: ContentItem[]) => {
    setContent(next);
    api.content.replace(next).catch(reportFail("content"));
  };
  const updateCalendar = (next: CalendarEntry[]) => {
    setCalendar(next);
    api.calendar.replace(next).catch(reportFail("calendar"));
  };

  const accName = (id: string): string => {
    const a = accounts.find((x) => x.id === id);
    return a ? a.name : "—";
  };
  const catType = (name: string): CategoryType => {
    const c = categories.find((x) => x.name === name);
    return c ? c.type : "general";
  };

  const askDelete = (text: string, onYes: () => void) =>
    setConfirm({ text, onYes });

  if (loading) {
    return (
      <>
        <StyleBlock />
        <div className="boot">
          <div className="boot-mark">SRC</div>
          <p>Memuat workspace…</p>
        </div>
      </>
    );
  }

  const navItems: { id: ViewId; label: string; icon: ReactNode }[] = [
    { id: "daily", label: "Daily Menu", icon: <IconCalendar size={19} /> },
    { id: "calendar", label: "Posting Calendar", icon: <IconGrid size={19} /> },
    { id: "footage", label: "Bank Footage", icon: <IconFilm size={19} /> },
    { id: "content", label: "Bank Content", icon: <IconLayers size={19} /> },
  ];

  return (
    <>
      <StyleBlock />
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">SRC</div>
            <div className="brand-text">
              <strong>Social Media</strong>
              <span>Management</span>
            </div>
          </div>

          <nav className="nav">
            {navItems.map((n) => (
              <button
                key={n.id}
                className={"nav-item" + (view === n.id ? " active" : "")}
                onClick={() => setView(n.id)}
              >
                <span className="nav-ico">{n.icon}</span>
                {n.label}
              </button>
            ))}
          </nav>

          <div className="side-foot">
            <div className="side-foot-label">Akun dikelola</div>
            <button
              className="acc-manage"
              onClick={() => setShowAccounts(true)}
            >
              <span className="acc-count">{accounts.length}/3</span>
              <span className="acc-names">
                {accounts.length
                  ? accounts.map((a) => a.name).join(" · ")
                  : "Belum ada akun"}
              </span>
              <IconUser size={16} />
            </button>
            <p className="side-note">1 aplikasi = 1 user · maksimal 3 akun</p>
          </div>
        </aside>

        <main className="main">
          {view === "daily" && (
            <DailyMenuView
              accounts={accounts}
              categories={categories}
              dailyMenus={dailyMenus}
              footage={footage}
              content={content}
              accName={accName}
              catType={catType}
              updateDaily={updateDaily}
              updateFootage={updateFootage}
              updateContent={updateContent}
              updateCategories={updateCategories}
              askDelete={askDelete}
              openAccounts={() => setShowAccounts(true)}
            />
          )}
          {view === "calendar" && (
            <CalendarView
              accounts={accounts}
              calendar={calendar}
              content={content}
              accName={accName}
              updateCalendar={updateCalendar}
              askDelete={askDelete}
              openAccounts={() => setShowAccounts(true)}
            />
          )}
          {view === "footage" && (
            <FootageView
              accounts={accounts}
              footage={footage}
              dailyMenus={dailyMenus}
              accName={accName}
              updateFootage={updateFootage}
              askDelete={askDelete}
              openAccounts={() => setShowAccounts(true)}
            />
          )}
          {view === "content" && (
            <ContentView
              accounts={accounts}
              content={content}
              dailyMenus={dailyMenus}
              accName={accName}
              updateContent={updateContent}
              askDelete={askDelete}
              openAccounts={() => setShowAccounts(true)}
            />
          )}
        </main>
      </div>

      {showAccounts && (
        <AccountManager
          accounts={accounts}
          dailyMenus={dailyMenus}
          footage={footage}
          content={content}
          calendar={calendar}
          updateAccounts={updateAccounts}
          askDelete={askDelete}
          onClose={() => setShowAccounts(false)}
        />
      )}
      {confirm && (
        <Confirm
          text={confirm.text}
          onYes={() => {
            confirm.onYes();
            setConfirm(null);
          }}
          onNo={() => setConfirm(null)}
        />
      )}
    </>
  );
}
