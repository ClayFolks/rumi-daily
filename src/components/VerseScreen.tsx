import { Bookmark, Headphones, ImageDown } from "lucide-react";
import type { Verse } from "@/data/verses";
import { useSpeech } from "@/lib/speech";
import { Button } from "@/components/ui/button";

type VerseScreenProps = {
  verse: Verse;
  kicker: string;
  detail?: string;
  kept: boolean;
  onToggleKeep: () => void;
  onShare: () => void;
  onBack?: () => void;
  showUnlock?: boolean;
};

export function VerseScreen({
  verse,
  kicker,
  detail,
  kept,
  onToggleKeep,
  onShare,
  onBack,
  showUnlock = false,
}: VerseScreenProps) {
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
            onClick={() => speech.speak(verse)}
            aria-pressed={speaking}
          >
            <Headphones aria-hidden="true" className="size-4" />
            {speaking ? "Stop" : "Listen"}
          </Button>
          <Button
            variant={kept ? "default" : "outline"}
            size="sm"
            onClick={onToggleKeep}
            aria-pressed={kept}
          >
            <Bookmark aria-hidden="true" className="size-4" />
            {kept ? "Kept" : "Keep"}
          </Button>
          <Button variant="outline" size="sm" onClick={onShare}>
            <ImageDown aria-hidden="true" className="size-4" />
            Share
          </Button>
        </div>
        {speech.error ? <p className="mt-2 text-sm text-pomegranate">{speech.error}</p> : null}

        <div
          data-testid="sung-slot"
          className="mt-4 rounded-sm border border-dashed border-dust/60 px-3 py-3"
        >
          <p className="text-[0.68rem] tracking-[0.18em] text-dust uppercase">Sung clip</p>
          {verse.sungClip ? (
            <audio className="mt-2 w-full" controls src={verse.sungClip} />
          ) : (
            <p className="mt-1 text-sm leading-6 text-ink-soft">
              No recording yet. This space is reserved for an mp3.
            </p>
          )}
        </div>
      </div>

      {showUnlock ? <UnlockNote /> : null}
    </article>
  );
}

function UnlockNote() {
  return (
    <section className="rounded-sm border border-saffron/40 bg-[#231c16] px-4 py-4">
      <p className="font-persian text-base text-paper" lang="fa" dir="rtl">
        سی بیت، روی همین دستگاه
      </p>
      <p className="mt-1 text-sm leading-6 text-paper/75">
        The whole pack stays in the browser. No account.
      </p>
      <button
        type="button"
        data-testid="unlock"
        className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-saffron/70 px-4 text-sm text-saffron"
        onClick={(event) => {
          event.preventDefault();
        }}
      >
        Lifetime unlock · $9.99
      </button>
      <p className="mt-2 text-center text-xs text-paper/55">
        Preview only. This button is not connected to a checkout.
      </p>
    </section>
  );
}
