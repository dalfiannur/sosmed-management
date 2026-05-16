import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

import type {
  Account,
  CalendarEntry,
  Category,
  CategoryType,
  ContentItem,
  DailyMenu,
  Footage,
} from "../src/types";

const DB_PATH = process.env.SOSMED_DB_PATH || "data/sosmed.db";
mkdirSync(dirname(DB_PATH), { recursive: true });

export const db = new Database(DB_PATH, { create: true });
db.exec("PRAGMA journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS accounts (
    id   TEXT PRIMARY KEY,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS categories (
    name TEXT PRIMARY KEY,
    type TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS daily_menus (
    id         TEXT PRIMARY KEY,
    category   TEXT NOT NULL,
    account_id TEXT NOT NULL,
    title      TEXT NOT NULL,
    brief_link TEXT NOT NULL DEFAULT '',
    date       TEXT NOT NULL,
    closed     INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER
  );

  CREATE TABLE IF NOT EXISTS footage (
    id            TEXT PRIMARY KEY,
    footage_id    TEXT NOT NULL,
    daily_menu_id TEXT,
    account_id    TEXT NOT NULL,
    title         TEXT NOT NULL,
    link          TEXT NOT NULL,
    used          INTEGER NOT NULL DEFAULT 0,
    created_at    INTEGER
  );

  CREATE TABLE IF NOT EXISTS content (
    id            TEXT PRIMARY KEY,
    posting_id    TEXT NOT NULL,
    daily_menu_id TEXT,
    account_id    TEXT NOT NULL,
    title         TEXT NOT NULL,
    link          TEXT NOT NULL,
    content_type  TEXT NOT NULL,
    used          INTEGER NOT NULL DEFAULT 0,
    posted        INTEGER NOT NULL DEFAULT 0,
    created_at    INTEGER
  );

  CREATE TABLE IF NOT EXISTS calendar (
    id            TEXT PRIMARY KEY,
    account_id    TEXT NOT NULL,
    date          TEXT NOT NULL,
    format        TEXT NOT NULL,
    title         TEXT NOT NULL DEFAULT '',
    content_link  TEXT NOT NULL DEFAULT '',
    caption       TEXT NOT NULL DEFAULT '',
    schedule_time TEXT NOT NULL DEFAULT '',
    created_at    INTEGER
  );
`);

// ---------- accounts ----------

interface AccountRow {
  id: string;
  name: string;
}

export const listAccounts = (): Account[] =>
  db.query("SELECT id, name FROM accounts ORDER BY rowid").all() as AccountRow[];

export const replaceAccounts = db.transaction((rows: Account[]) => {
  db.exec("DELETE FROM accounts");
  const stmt = db.prepare("INSERT INTO accounts (id, name) VALUES (?, ?)");
  for (const r of rows) stmt.run(r.id, r.name);
});

// ---------- categories ----------

interface CategoryRow {
  name: string;
  type: string;
}

export const listCategories = (): Category[] =>
  (
    db.query("SELECT name, type FROM categories ORDER BY rowid").all() as CategoryRow[]
  ).map((r) => ({ name: r.name, type: r.type as CategoryType }));

export const replaceCategories = db.transaction((rows: Category[]) => {
  db.exec("DELETE FROM categories");
  const stmt = db.prepare("INSERT INTO categories (name, type) VALUES (?, ?)");
  for (const r of rows) stmt.run(r.name, r.type);
});

// ---------- daily menus ----------

interface DailyMenuRow {
  id: string;
  category: string;
  account_id: string;
  title: string;
  brief_link: string;
  date: string;
  closed: number;
  created_at: number | null;
}

const dailyMenuFromRow = (r: DailyMenuRow): DailyMenu => ({
  id: r.id,
  category: r.category,
  accountId: r.account_id,
  title: r.title,
  briefLink: r.brief_link,
  date: r.date,
  closed: Boolean(r.closed),
  createdAt: r.created_at ?? undefined,
});

export const listDailyMenus = (): DailyMenu[] =>
  (
    db.query("SELECT * FROM daily_menus ORDER BY rowid").all() as DailyMenuRow[]
  ).map(dailyMenuFromRow);

export const replaceDailyMenus = db.transaction((rows: DailyMenu[]) => {
  db.exec("DELETE FROM daily_menus");
  const stmt = db.prepare(`
    INSERT INTO daily_menus
      (id, category, account_id, title, brief_link, date, closed, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const r of rows)
    stmt.run(
      r.id,
      r.category,
      r.accountId,
      r.title,
      r.briefLink,
      r.date,
      r.closed ? 1 : 0,
      r.createdAt ?? null,
    );
});

// ---------- footage ----------

interface FootageRow {
  id: string;
  footage_id: string;
  daily_menu_id: string | null;
  account_id: string;
  title: string;
  link: string;
  used: number;
  created_at: number | null;
}

const footageFromRow = (r: FootageRow): Footage => ({
  id: r.id,
  footageId: r.footage_id,
  dailyMenuId: r.daily_menu_id,
  accountId: r.account_id,
  title: r.title,
  link: r.link,
  used: Boolean(r.used),
  createdAt: r.created_at ?? undefined,
});

export const listFootage = (): Footage[] =>
  (
    db.query("SELECT * FROM footage ORDER BY rowid").all() as FootageRow[]
  ).map(footageFromRow);

export const replaceFootage = db.transaction((rows: Footage[]) => {
  db.exec("DELETE FROM footage");
  const stmt = db.prepare(`
    INSERT INTO footage
      (id, footage_id, daily_menu_id, account_id, title, link, used, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const r of rows)
    stmt.run(
      r.id,
      r.footageId,
      r.dailyMenuId,
      r.accountId,
      r.title,
      r.link,
      r.used ? 1 : 0,
      r.createdAt ?? null,
    );
});

// ---------- content ----------

interface ContentRow {
  id: string;
  posting_id: string;
  daily_menu_id: string | null;
  account_id: string;
  title: string;
  link: string;
  content_type: string;
  used: number;
  posted: number;
  created_at: number | null;
}

const contentFromRow = (r: ContentRow): ContentItem => ({
  id: r.id,
  postingId: r.posting_id,
  dailyMenuId: r.daily_menu_id,
  accountId: r.account_id,
  title: r.title,
  link: r.link,
  contentType: r.content_type,
  used: Boolean(r.used),
  posted: Boolean(r.posted),
  createdAt: r.created_at ?? undefined,
});

export const listContent = (): ContentItem[] =>
  (
    db.query("SELECT * FROM content ORDER BY rowid").all() as ContentRow[]
  ).map(contentFromRow);

export const replaceContent = db.transaction((rows: ContentItem[]) => {
  db.exec("DELETE FROM content");
  const stmt = db.prepare(`
    INSERT INTO content
      (id, posting_id, daily_menu_id, account_id, title, link,
       content_type, used, posted, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const r of rows)
    stmt.run(
      r.id,
      r.postingId,
      r.dailyMenuId,
      r.accountId,
      r.title,
      r.link,
      r.contentType,
      r.used ? 1 : 0,
      r.posted ? 1 : 0,
      r.createdAt ?? null,
    );
});

// ---------- calendar ----------

interface CalendarRow {
  id: string;
  account_id: string;
  date: string;
  format: string;
  title: string;
  content_link: string;
  caption: string;
  schedule_time: string;
  created_at: number | null;
}

const calendarFromRow = (r: CalendarRow): CalendarEntry => ({
  id: r.id,
  accountId: r.account_id,
  date: r.date,
  format: r.format,
  title: r.title,
  contentLink: r.content_link,
  caption: r.caption,
  scheduleTime: r.schedule_time,
  createdAt: r.created_at ?? undefined,
});

export const listCalendar = (): CalendarEntry[] =>
  (
    db.query("SELECT * FROM calendar ORDER BY rowid").all() as CalendarRow[]
  ).map(calendarFromRow);

export const replaceCalendar = db.transaction((rows: CalendarEntry[]) => {
  db.exec("DELETE FROM calendar");
  const stmt = db.prepare(`
    INSERT INTO calendar
      (id, account_id, date, format, title, content_link, caption,
       schedule_time, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const r of rows)
    stmt.run(
      r.id,
      r.accountId,
      r.date,
      r.format,
      r.title,
      r.contentLink,
      r.caption,
      r.scheduleTime,
      r.createdAt ?? null,
    );
});
