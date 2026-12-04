import { useEffect, useState } from "react";
import { Check } from "iconoir-react";
import type { Turn } from "@/search";
import { LogoMark } from "./Logo";
import { PersonRow } from "./PersonRow";
import { useReveal } from "./useReveal";

interface Props {
  turn: Turn;
  selectedId: string | null;
  saved: Set<string>;
  requested: Set<string>;
  onOpen: (id: string) => void;
  onIntro: (id: string) => void;
  onSave: (id: string) => void;
  onPlayed: () => void;
  onProgress: () => void;
}

/** Cosign's reply. On first show the steps tick off one by one, then the summary, then the people rise in. */
export function Answer({ turn, selectedId, saved, requested, onOpen, onIntro, onSave, onPlayed, onProgress }: Props) {
  const { steps, summary, results } = turn;
  // Stages: one per step, then the summary, then the list.
  const stage = useReveal(steps.length + 2, !turn.played, 650, onPlayed);
  const stepsDone = Math.min(stage, steps.length);
  const showSummary = stage > steps.length;
  const showList = stage > steps.length + 1;
  const thinking = stage < steps.length;
  // Latched at mount, so rows finish rising after the turn is marked as played.
  const [rise] = useState(!turn.played);

  useEffect(() => {
    if (!turn.played) onProgress();
  }, [stage, turn.played, onProgress]);

  return (
    <div aria-busy={thinking}>
      <p className="flex items-center gap-2 text-sm font-medium">
        <LogoMark className="size-5" />
        Cosign
      </p>
      {thinking ? (
        <ol className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground" aria-label="What Cosign is doing">
          {steps.slice(0, stepsDone + 1).map((s, i) => (
            <li key={s} className="flex items-center gap-2 animate-in fade-in slide-in-from-bottom-1 duration-base">
              {i < stepsDone ? (
                <Check className="size-4 text-success" aria-hidden />
              ) : (
                <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-border border-t-foreground" />
              )}
              <span className={i < stepsDone ? "" : "text-foreground"}>{s}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground animate-in fade-in duration-base">
          <Check className="size-3.5 text-success" aria-hidden />
          {steps.join(", ")}
        </p>
      )}

      {showSummary && <p className="mt-4 text-base leading-relaxed text-foreground animate-in fade-in duration-slow">{summary}</p>}

      {showList && results.length > 0 && (
        <ol className="mt-4 flex flex-col gap-1" aria-label="Matches">
          {results.map((p, i) => (
            <PersonRow
              key={p.id}
              person={p}
              rank={i}
              animate={rise}
              selected={selectedId === p.id}
              saved={saved.has(p.id)}
              requested={requested.has(p.id)}
              onOpen={() => onOpen(p.id)}
              onIntro={() => onIntro(p.id)}
              onSave={() => onSave(p.id)}
            />
          ))}
        </ol>
      )}
    </div>
  );
}
