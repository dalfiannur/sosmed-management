export type CategoryType = "footage" | "content" | "posting" | "general";

export type ContentType = "Reels" | "Carousel" | "Single Post" | "Special Day";

export interface Account {
  id: string;
  name: string;
}

export interface Category {
  name: string;
  type: CategoryType;
}

export interface DailyMenu {
  id: string;
  category: string;
  accountId: string;
  title: string;
  briefLink: string;
  date: string;
  closed: boolean;
  createdAt?: number;
}

export interface Footage {
  id: string;
  footageId: string;
  dailyMenuId: string | null;
  accountId: string;
  title: string;
  link: string;
  used: boolean;
  createdAt?: number;
}

export interface ContentItem {
  id: string;
  postingId: string;
  dailyMenuId: string | null;
  accountId: string;
  title: string;
  link: string;
  contentType: string;
  used: boolean;
  posted: boolean;
  createdAt?: number;
}

export interface CalendarEntry {
  id: string;
  accountId: string;
  date: string;
  format: string;
  title: string;
  contentLink: string;
  caption: string;
  scheduleTime: string;
  createdAt?: number;
}

export type Draft<T extends { id: string }> = Omit<T, "id"> & { id?: string };

export type AskDelete = (text: string, onYes: () => void) => void;

export type AccountId = string;
