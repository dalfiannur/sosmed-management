import type {
  Account,
  CalendarEntry,
  Category,
  ContentItem,
  DailyMenu,
  Footage,
} from "./types";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

async function putJson(path: string, body: unknown): Promise<void> {
  const res = await fetch(path, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`PUT ${path} → ${res.status}`);
}

function resource<T>(path: string) {
  return {
    list: () => getJson<T[]>(path),
    replace: (next: T[]) => putJson(path, next),
  };
}

export const api = {
  accounts: resource<Account>("/api/accounts"),
  categories: resource<Category>("/api/categories"),
  dailyMenus: resource<DailyMenu>("/api/daily-menus"),
  footage: resource<Footage>("/api/footage"),
  content: resource<ContentItem>("/api/content"),
  calendar: resource<CalendarEntry>("/api/calendar"),
};
