import type { Verse } from "@/data/verses";

/** Stable calendar-day index. The same local date always picks the same couplet. */
export function indexForDate(date: Date, count: number): number {
  if (count <= 0) return 0;
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.floor(utc / 86_400_000);
  return ((days % count) + count) % count;
}

export function verseForDate(date: Date, pack: readonly Verse[]): Verse {
  return pack[indexForDate(date, pack.length)] ?? pack[0];
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
