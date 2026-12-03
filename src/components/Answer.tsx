import type { Person } from "../data";
import { LogoMark } from "./icons";
import { PersonRow } from "./PersonRow";

interface Props {
  summary: string;
  steps: string[];
  results: Person[];
  selectedId: string | null;
  saved: Set<string>;
  requested: Set<string>;
  onOpen: (id: string) => void;
  onIntro: (id: string) => void;
  onSave: (id: string) => void;
}

/** Cosign's reply: what it did, one plain sentence, then the ranked people. */
export function Answer({ summary, steps, results, selectedId, saved, requested, onOpen, onIntro, onSave }: Props) {
  return (
    <div className="flex gap-3">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-ink">
        <LogoMark className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex h-8 items-center text-sm font-medium">Cosign</p>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3" aria-label="What Cosign did">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="h-px w-3 bg-line-strong" />}
              {s}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[0.9375rem] leading-relaxed">{summary}</p>

        {results.length > 0 && (
          <ol className="mt-4 overflow-hidden rounded-xl border border-line" aria-label="Matches">
            {results.map((p, i) => (
              <PersonRow
                key={p.id}
                person={p}
                rank={i}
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
    </div>
  );
}
