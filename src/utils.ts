import { DAYS_ID, MONTHS_ID, MONTHS_SHORT } from "./constants";

export const uid = (): string =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function nextCode<T, K extends keyof T>(
  items: T[],
  field: K,
  prefix: string,
): string {
  let max = 0;
  items.forEach((it) => {
    const raw = it[field];
    const value = typeof raw === "string" ? raw : "";
    const m = value.match(/(\d+)\s*$/);
    if (m) max = Math.max(max, parseInt(m[1]!, 10));
  });
  return prefix + String(max + 1).padStart(3, "0");
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
}

export function fmtDateShort(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
}

export function downloadCSV(
  filename: string,
  rows: ReadonlyArray<ReadonlyArray<string | number | null | undefined>>,
): void {
  const csv = rows
    .map((r) =>
      r
        .map((c) => {
          const s = c == null ? "" : String(c);
          return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        })
        .join(","),
    )
    .join("\n");
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
