import { useEffect, useState } from "react";
import type { Verse } from "@/data/verses";
import { renderShareCard, shareFileName, type ShareCard } from "@/lib/shareCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ShareDialogProps = {
  verse: Verse | null;
  onOpenChange: (open: boolean) => void;
};

export function ShareDialog({ verse, onOpenChange }: ShareDialogProps) {
  const [result, setResult] = useState<{
    id: string;
    card?: ShareCard;
    error?: string;
  } | null>(null);
  const open = verse !== null;
  const card = result && verse && result.id === verse.id ? (result.card ?? null) : null;
  const error = result && verse && result.id === verse.id ? (result.error ?? null) : null;

  useEffect(() => {
    if (!verse) return;
    let cancelled = false;
    let localUrl: string | null = null;
    const id = verse.id;
    renderShareCard(verse)
      .then((drawn) => {
        if (cancelled) {
          URL.revokeObjectURL(drawn.url);
          return;
        }
        localUrl = drawn.url;
        setResult({ id, card: drawn });
      })
      .catch(() => {
        if (!cancelled) setResult({ id, error: "The card could not be drawn." });
      });
    return () => {
      cancelled = true;
      if (localUrl) URL.revokeObjectURL(localUrl);
    };
  }, [verse]);

  function download() {
    if (!verse || !card) return;
    const link = document.createElement("a");
    link.href = card.url;
    link.download = shareFileName(verse);
    link.click();
  }

  async function shareFile() {
    if (!verse || !card) return;
    const file = new File([card.blob], shareFileName(verse), { type: "image/png" });
    if (!navigator.canShare?.({ files: [file] })) {
      download();
      return;
    }
    try {
      await navigator.share({
        files: [file],
        title: "Rumi Daily",
        text: verse.english,
      });
    } catch (shareError) {
      if (shareError instanceof DOMException && shareError.name === "AbortError") return;
      download();
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share card</DialogTitle>
          <DialogDescription>
            A paper card with the Persian couplet and the English, exported as a PNG.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[58dvh] overflow-auto rounded-sm border border-pomegranate/30 bg-paper-deep">
          {card ? (
            <img
              data-testid="share-card-image"
              src={card.url}
              alt={
                verse
                  ? `${verse.persian[0]} ${verse.english}`
                  : "Share card"
              }
              className="block w-full"
            />
          ) : (
            <p className="px-4 py-16 text-center text-sm text-ink-soft">
              {error ?? "Composing the card…"}
            </p>
          )}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="outline" disabled={!card} onClick={download}>
            Download PNG
          </Button>
          <Button variant="saffron" disabled={!card} onClick={() => void shareFile()}>
            Share image
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
