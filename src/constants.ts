import type { Category, CategoryType, ContentType } from "./types";

export const DEFAULT_CATEGORIES: Category[] = [
  { name: "Bank Footage Day", type: "footage" },
  { name: "Reels Batch Day", type: "content" },
  { name: "Carousel Batch Day", type: "content" },
  { name: "Single Post Batch Day", type: "content" },
  { name: "Special Day Brand", type: "content" },
  { name: "Revision + Posting Day", type: "posting" },
];

export const TYPE_META: Record<CategoryType, { label: string; cls: string }> = {
  footage: { label: "Footage", cls: "tg-footage" },
  content: { label: "Konten", cls: "tg-content" },
  posting: { label: "Posting", cls: "tg-posting" },
  general: { label: "Umum", cls: "tg-general" },
};

export const CONTENT_TYPES: ContentType[] = [
  "Reels",
  "Carousel",
  "Single Post",
  "Special Day",
];

export const CATEGORY_TO_CONTENT: Record<string, ContentType> = {
  "Reels Batch Day": "Reels",
  "Carousel Batch Day": "Carousel",
  "Single Post Batch Day": "Single Post",
  "Special Day Brand": "Special Day",
};

export const DAYS_ID = [
  "Min",
  "Sen",
  "Sel",
  "Rab",
  "Kam",
  "Jum",
  "Sab",
] as const;

export const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

export const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;
