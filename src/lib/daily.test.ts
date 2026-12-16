import { describe, expect, it } from "vitest";
import { verses } from "../data/verses";
import { indexForDate, verseForDate } from "./daily";

describe("indexForDate", () => {
  it("picks the same couplet for every time on one local day", () => {
    const morning = new Date(2026, 11, 16, 0, 5, 0);
    const evening = new Date(2026, 11, 16, 23, 59, 0);
    expect(indexForDate(morning, verses.length)).toBe(indexForDate(evening, verses.length));
  });

  it("follows the day count modulo the pack size", () => {
    const date = new Date(2026, 0, 1);
    const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const days = Math.floor(utc / 86_400_000);
    expect(indexForDate(date, 30)).toBe(((days % 30) + 30) % 30);
  });

  it("stays inside the pack across a long run of days", () => {
    const start = new Date(2024, 0, 1);
    const seen = new Set<number>();
    for (let offset = 0; offset < 400; offset += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + offset);
      const index = indexForDate(date, 30);
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(30);
      seen.add(index);
    }
    expect(seen.size).toBe(30);
  });

  it("returns 0 when the pack is empty", () => {
    expect(indexForDate(new Date(2026, 5, 2), 0)).toBe(0);
  });
});

describe("verseForDate", () => {
  it("returns the couplet at the daily index", () => {
    const date = new Date(2026, 5, 2, 15, 45, 0);
    expect(verseForDate(date, verses)).toBe(verses[indexForDate(date, verses.length)]);
    expect(verseForDate(date, verses).id).toBe(verses[indexForDate(date, verses.length)].id);
  });
});
