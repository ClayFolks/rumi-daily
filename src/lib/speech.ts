import { useCallback, useEffect, useState } from "react";
import type { Verse } from "@/data/verses";

export function useSpeech() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.getVoices();
    const onVoices = () => synth.getVoices();
    synth.addEventListener("voiceschanged", onVoices);
    return () => {
      synth.removeEventListener("voiceschanged", onVoices);
      synth.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setActiveId(null);
  }, []);

  const speak = useCallback(
    (verse: Verse) => {
      if (!("speechSynthesis" in window)) {
        setError("This browser has no speech engine.");
        return;
      }
      if (activeId === verse.id) {
        stop();
        return;
      }

      window.speechSynthesis.cancel();
      setError(null);
      const utterance = new SpeechSynthesisUtterance(`${verse.persian[0]}، ${verse.persian[1]}`);
      utterance.lang = "fa-IR";
      utterance.rate = 0.82;
      const voice = window.speechSynthesis
        .getVoices()
        .find((item) => item.lang.toLowerCase().startsWith("fa"));
      if (voice) utterance.voice = voice;
      utterance.onend = () => {
        setActiveId((current) => (current === verse.id ? null : current));
      };
      utterance.onerror = () => {
        setActiveId(null);
        setError("This browser did not speak the verse.");
      };
      setActiveId(verse.id);
      window.speechSynthesis.speak(utterance);
    },
    [activeId, stop],
  );

  return { activeId, error, speak, stop };
}
