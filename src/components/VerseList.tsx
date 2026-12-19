import { Bookmark } from "lucide-react";
import { useState } from "react";
import type { Verse, VerseWork } from "@/data/verses";
import { cn } from "@/lib/utils";
import { ProPill, requirePro, usePro } from "@/pro";

/** Free tier: the first 8 couplets of the pack and up to 3 kept favorites. */
export const FREE_LIBRARY_COUNT = 8;
export const FREE_KEPT_LIMIT = 3;

type Filter = "all" | VerseWork;

type VerseListProps = {
  verses: readonly Verse[];
  todayId: string;
  favoriteIds: readonly string[];
  mode: "all" | "kept";
  onOpen: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onBrowse?: () => void;
};

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All" },
  { id: "Masnavi", label: "Masnavi" },
  { id: "Divan-e Shams", label: "Divan" },
];

export function VerseList({
  verses,
  todayId,
  favoriteIds,
  mode,
  onOpen,
  onToggleFavorite,
  onBrowse,
}: VerseListProps) {
  const pro = usePro();
  const [filter, setFilter] = useState<Filter>("all");
  const keepLocked = !pro && favoriteIds.length >= FREE_KEPT_LIMIT;
  const isLocked = (verse: Verse) =>
    !pro && mode === "all" && verses.findIndex((item) => item.id === verse.id) >= FREE_LIBRARY_COUNT;
  const pool =
    mode === "kept" ? verses.filter((verse) => favoriteIds.includes(verse.id)) : verses;
  const visible =
    mode === "kept" || filter === "all"
      ? pool
      : pool.filter((verse) => verse.work === filter);
  const keptOrder =
    mode === "kept"
      ? favoriteIds
          .map((id) => visible.find((verse) => verse.id === id))
          .filter((verse): verse is Verse => Boolean(verse))
      : visible;

  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h1 className="font-literary text-3xl text-paper">
            {mode === "kept" ? "Kept" : "The pack"}
          </h1>
          <p className="mt-1 text-sm text-paper/70">
            {mode === "kept"
              ? "Stored in this browser."
              : `${verses.length} couplets, chosen from the Masnavi and the Divan-e Shams.`}
          </p>
        </div>
        <p data-testid="pack-count" className="text-sm text-saffron tabular-nums">
          {mode === "kept" ? keptOrder.length : verses.length}
        </p>
      </div>

      {mode === "all" ? (
        <div className="mb-4 flex gap-2" role="tablist" aria-label="Filter the pack">
          {FILTERS.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm",
                  selected ? "bg-saffron text-ink" : "bg-paper/10 text-paper",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {keptOrder.length === 0 ? (
        <div className="sheet px-6 py-10 text-center">
          <p className="font-literary text-2xl text-ink">Nothing kept yet</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Mark a couplet and it stays here, on this device, with no account.
          </p>
          {onBrowse ? (
            <button
              type="button"
              onClick={onBrowse}
              className="mt-4 text-sm text-pomegranate underline-offset-4 hover:underline"
            >
              Browse the pack
            </button>
          ) : null}
        </div>
      ) : (
        <ol data-testid="verse-list" className="space-y-2">
          {keptOrder.map((verse) => {
            const number = verses.findIndex((item) => item.id === verse.id) + 1;
            const kept = favoriteIds.includes(verse.id);
            const isToday = verse.id === todayId;
            const locked = isLocked(verse);
            return (
              <li key={verse.id} className="slip flex items-stretch overflow-hidden rounded-sm">
                <button
                  type="button"
                  onClick={() => {
                    if (locked && !requirePro("Couplet " + String(number).padStart(2, "0"))) return;
                    onOpen(verse.id);
                  }}
                  aria-label={locked ? "Couplet " + number + " is a Pro feature. Unlock Pro" : undefined}
                  className="min-w-0 flex-1 px-4 py-3 text-left"
                >
                  <span className="flex items-center gap-2 text-[0.68rem] tracking-[0.16em] text-dust uppercase">
                    <span className="tabular-nums">{String(number).padStart(2, "0")}</span>
                    {isToday ? <span className="text-saffron-deep">Today</span> : null}
                    <span className="truncate">{verse.work}</span>
                    {locked ? <ProPill /> : null}
                  </span>
                  <span
                    lang="fa"
                    dir="rtl"
                    className="mt-1 block text-right font-persian text-lg leading-8 text-ink"
                  >
                    {verse.persian[0]}
                  </span>
                  <span lang="en" dir="ltr" className="mt-1 line-clamp-2 block text-sm leading-5 text-ink-soft">
                    {verse.english}
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={kept}
                  aria-label={kept ? "Remove from kept" : "Keep this couplet"}
                  onClick={() => {
                    if (!kept && keepLocked && !requirePro("Keeping more than 3 couplets")) return;
                    onToggleFavorite(verse.id);
                  }}
                  className="flex flex-col items-center justify-center gap-1 px-3 text-pomegranate"
                >
                  <Bookmark
                    aria-hidden="true"
                    className={cn("size-5", kept ? "fill-pomegranate" : "fill-transparent")}
                  />
                  {!kept && keepLocked ? <ProPill /> : null}
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
