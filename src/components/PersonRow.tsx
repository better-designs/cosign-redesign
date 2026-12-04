import { BadgeCheck, Bookmark, Check, NavArrowRight, Sparks } from "iconoir-react";
import { Bookmark as BookmarkSolid } from "iconoir-react/solid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Person } from "@/data";
import { cn } from "@/lib/utils";
import { PersonAvatar } from "./PersonAvatar";

interface Props {
  person: Person;
  rank: number;
  /** Rise in on first show, one row after another. */
  animate: boolean;
  selected: boolean;
  saved: boolean;
  requested: boolean;
  onOpen: () => void;
  onIntro: () => void;
  onSave: () => void;
}

/** One match: who they are, where they have been, why Cosign picked them, and the intro. */
export function PersonRow({ person: p, rank, animate, selected, saved, requested, onOpen, onIntro, onSave }: Props) {
  return (
    <li
      className={cn(
        "group relative -mx-4 rounded-2xl px-4 py-5 transition-colors duration-base",
        selected ? "bg-surface-subtle" : "hover:bg-surface-subtle",
        animate && "rise",
      )}
      style={animate ? { animationDelay: `${rank * 120}ms` } : undefined}
    >
      <div className="flex gap-4">
        <PersonAvatar initials={p.initials} hue={p.hue} photo={p.photo} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1.5 text-lg font-medium leading-tight">
            <button
              type="button"
              onClick={onOpen}
              aria-pressed={selected}
              className="text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {p.name}
            </button>
            {p.verified && <BadgeCheck className="size-4 text-brand" aria-label="Verified" />}
          </h3>
          <p className="mt-1 text-sm leading-snug text-muted-strong">{p.headline}</p>
          <ol className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-xs text-muted-foreground" aria-label="Path">
            {p.path.map((s, i) => (
              <li key={s.company} className="flex items-center gap-1">
                {i > 0 && <NavArrowRight className="size-3" aria-hidden />}
                {s.company}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-accent-subtle px-4 py-3 sm:ml-18">
        <p className="flex items-center gap-1.5 text-xs font-medium text-brand">
          <Sparks className="size-3.5" aria-hidden />
          Why they fit
        </p>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-foreground">{p.why}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 sm:ml-18">
        <ul className="mr-auto flex flex-wrap gap-1.5" aria-label="Signals">
          {p.signals.map((s) => (
            <li key={s}>
              <Badge size="lg">{s}</Badge>
            </li>
          ))}
        </ul>
        <div className="relative z-10 flex items-center gap-1.5 max-sm:w-full">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onSave}
            aria-pressed={saved}
            aria-label={saved ? `Saved ${p.name}` : `Save ${p.name} to a list`}
          >
            {saved ? <BookmarkSolid className="size-4 text-foreground" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
          </Button>
          {requested ? (
            <Button variant="secondary" size="sm" onClick={onOpen} className="max-sm:flex-1">
              <Check className="size-4 text-success" aria-hidden />
              Intro requested
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={onIntro} className="max-sm:flex-1">
              Ask for an intro
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}
