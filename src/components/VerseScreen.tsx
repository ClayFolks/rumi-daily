import { Bookmark, Headphones, ImageDown } from "lucide-react";
import type { Verse } from "@/data/verses";
import { useSpeech } from "@/lib/speech";
import { Button } from "@/components/ui/button";
import { ProPill, requirePro, usePro } from "@/pro";

type VerseScreenProps = {
  verse: Verse;
  kicker: string;
  detail?: string;
  kept: boolean;
  onToggleKeep: () => void;
  onShare: () => void;
  onBack?: () => void;
};

export function VerseScreen({
  verse,
  kicker,
  detail,
  kept,
  onToggleKeep,
  onShare,
  onBack,
  keepLocked = false,
}: VerseScreenProps & { keepLocked?: boolean }) {
  const pro = usePro();
  const speech = useSpeech();
  const speaking = speech.activeId === verse.id;

  return (
    <article className="space-y-4">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-saffron underline-offset-4 hover:underline"
        >
          Back
        </button>
      ) : null}

      <div className="sheet px-5 py-6 sm:px-7">
        <p className="text-[0.72rem] tracking-[0.22em] text-saffron-deep uppercase">{kicker}</p>
        {detail ? <p className="mt-1 text-sm text-ink-soft">{detail}</p> : null}

        <div className="mt-5 space-y-3" data-testid="verse-persian" lang="fa" dir="rtl">
          {verse.persian.map((line) => (
            <p key={line} className="font-persian text-[1.22rem] leading-[1.9] font-medium text-balance text-ink sm:text-[1.55rem]">
              {line}
            </p>
          ))}
        </div>

        <div className="mt-5 space-y-1" lang="en" dir="ltr">
          {verse.transliteration.map((line) => (
            <p key={line} className="text-[0.95rem] leading-6 text-dust italic">
              {line}
            </p>
          ))}
        </div>

        <div className="my-5 h-px w-16 bg-saffron" />

        <p data-testid="verse-english" lang="en" dir="ltr" className="text-[1.12rem] leading-7 text-ink">
          {verse.english}
        </p>
        <p data-testid="verse-source" className="mt-4 text-xs tracking-wide text-dust uppercase">
          {verse.source}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <Button
            variant={speaking ? "default" : "outline"}
            size="sm"
            onClick={() => {
              if (!pro && !speaking && !requirePro("Listen aloud")) return;
              speech.speak(verse);
            }}
            aria-pressed={speaking}
          >
            <Headphones aria-hidden="true" className="size-4" />
            {speaking ? "Stop" : "Listen"}
            {!pro ? <ProPill /> : null}
          </Button>
          <Button
            variant={kept ? "default" : "outline"}
            size="sm"
            onClick={() => {
              if (keepLocked && !kept && !requirePro("Keeping more than 3 couplets")) return;
              onToggleKeep();
            }}
            aria-pressed={kept}
          >
            <Bookmark aria-hidden="true" className="size-4" />
            {kept ? "Kept" : "Keep"}
            {keepLocked && !kept ? <ProPill /> : null}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (!pro && !requirePro("Share-card download")) return;
              onShare();
            }}
          >
            <ImageDown aria-hidden="true" className="size-4" />
            Share
            {!pro ? <ProPill /> : null}
          </Button>
        </div>
        {speech.error ? <p className="mt-2 text-sm text-pomegranate">{speech.error}</p> : null}
      </div>
    </article>
  );
}
