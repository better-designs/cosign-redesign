import { useEffect, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts up from 0 to `total`, one step every `ms`, so an answer can play in piece by piece.
 * Starts at `total` when `play` is false or the reader asked for reduced motion, and calls `onDone` at the end.
 */
export function useReveal(total: number, play: boolean, ms: number, onDone: () => void) {
  const [stage, setStage] = useState(() => (play && !reduced() ? 0 : total));
  useEffect(() => {
    if (stage >= total) {
      if (play) onDone();
      return;
    }
    const t = window.setTimeout(() => setStage((s) => s + 1), ms);
    return () => window.clearTimeout(t);
    // onDone is read once at the end; the stage drives the timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, total, ms, play]);
  return stage;
}
