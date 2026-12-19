import { useState } from "react";
import { ShareDialog } from "@/components/ShareDialog";
import { Shell, type NavKey } from "@/components/Shell";
import { VerseList } from "@/components/VerseList";
import { VerseScreen } from "@/components/VerseScreen";
import { verseById, verses } from "@/data/verses";
import { formatLongDate, indexForDate, verseForDate } from "@/lib/daily";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { FREE_KEPT_LIMIT, FREE_LIBRARY_COUNT } from "@/components/VerseList";
import { requirePro, usePro } from "@/pro";

type Screen =
  | { kind: "today" }
  | { kind: "verses" }
  | { kind: "kept" }
  | { kind: "reading"; id: string; back: "verses" | "kept" };

export function App() {
  const [screen, setScreen] = useState<Screen>({ kind: "today" });
  const [shareId, setShareId] = useState<string | null>(null);
  const favoriteIds = useFavorites();
  const pro = usePro();
  const keepLocked = !pro && favoriteIds.length >= FREE_KEPT_LIMIT;
  const [todayDate] = useState(() => new Date());
  const today = verseForDate(todayDate, verses);
  const todayIndex = indexForDate(todayDate, verses.length);
  const shareVerse = shareId ? (verseById(shareId) ?? null) : null;

  const nav: NavKey =
    screen.kind === "reading" ? screen.back : screen.kind === "today" ? "today" : screen.kind;

  function openNav(key: NavKey) {
    setScreen({ kind: key });
    window.scrollTo({ top: 0 });
  }

  let body = null;
  if (screen.kind === "verses" || screen.kind === "kept") {
    body = (
      <VerseList
        verses={verses}
        todayId={today.id}
        favoriteIds={favoriteIds}
        mode={screen.kind === "kept" ? "kept" : "all"}
        onOpen={(id) => {
          if (
            !pro &&
            screen.kind === "verses" &&
            verses.findIndex((verse) => verse.id === id) >= FREE_LIBRARY_COUNT &&
            !requirePro("This couplet")
          )
            return;
          setScreen({ kind: "reading", id, back: screen.kind === "kept" ? "kept" : "verses" });
          window.scrollTo({ top: 0 });
        }}
        onToggleFavorite={toggleFavorite}
        onBrowse={screen.kind === "kept" ? () => openNav("verses") : undefined}
      />
    );
  } else {
    const reading = screen.kind === "reading" ? verseById(screen.id) : today;
    if (!reading) {
      body = (
        <div className="sheet px-6 py-10 text-center">
          <p className="font-literary text-2xl text-ink">That couplet is not in this pack.</p>
          <button
            type="button"
            className="mt-4 text-sm text-pomegranate underline-offset-4 hover:underline"
            onClick={() => openNav("today")}
          >
            Back to today
          </button>
        </div>
      );
    } else {
      const isToday = reading.id === today.id && screen.kind === "today";
      body = (
        <VerseScreen
          verse={reading}
          kicker={isToday ? "Today" : "From the pack"}
          detail={
            isToday ? `${formatLongDate(todayDate)} · ${todayIndex + 1} of ${verses.length}` : undefined
          }
          kept={favoriteIds.includes(reading.id)}
          onToggleKeep={() => toggleFavorite(reading.id)}
          keepLocked={keepLocked}
          onShare={() => setShareId(reading.id)}
          onBack={
            screen.kind === "reading"
              ? () => {
                  setScreen({ kind: screen.back });
                  window.scrollTo({ top: 0 });
                }
              : undefined
          }
        />
      );
    }
  }

  return (
    <Shell active={nav} onNavigate={openNav}>
      {body}
      <ShareDialog verse={shareVerse} onOpenChange={(open) => !open && setShareId(null)} />
    </Shell>
  );
}
