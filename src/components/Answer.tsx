import { Check } from "iconoir-react";
import { Badge } from "@/components/ui/badge";
import type { Person } from "@/data";
import { LogoMark } from "./Logo";
import { PersonRow } from "./PersonRow";

interface Props {
  summary: string;
  steps: string[];
  results: Person[];
  saved: Set<string>;
  requested: Set<string>;
  onOpen: (id: string) => void;
  onIntro: (id: string) => void;
  onSave: (id: string) => void;
}

/** Cosign's reply: what it did, one plain sentence, then the ranked people. */
export function Answer({ summary, steps, results, saved, requested, onOpen, onIntro, onSave }: Props) {
  return (
    <div>
      <Badge variant="muted" size="lg" className="gap-1.5 text-foreground">
        <LogoMark className="size-3.5" />
        Cosign
      </Badge>
      <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="What Cosign did">
        {steps.map((s) => (
          <li key={s} className="flex items-center gap-1.5">
            <Check className="size-3.5 text-success" aria-hidden />
            {s}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-base leading-relaxed">{summary}</p>

      {results.length > 0 && (
        <ol className="mt-4 divide-y divide-border" aria-label="Matches">
          {results.map((p, i) => (
            <PersonRow
              key={p.id}
              person={p}
              rank={i}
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
