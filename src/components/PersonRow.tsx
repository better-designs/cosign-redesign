import { BadgeCheck, Bookmark, Check } from "iconoir-react";
import { Bookmark as BookmarkSolid } from "iconoir-react/solid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Person } from "@/data";
import { PersonAvatar } from "./PersonAvatar";

interface Props {
  person: Person;
  rank: number;
  /** Rise in on first show, one row after another. */
  animate: boolean;
  saved: boolean;
  requested: boolean;
  onOpen: () => void;
  onIntro: () => void;
  onSave: () => void;
}

/** One match: who they are, why they fit, and the two things you can do next. */
export function PersonRow({ person: p, rank, animate, saved, requested, onOpen, onIntro, onSave }: Props) {
  return (
    <li className={`flex gap-4 py-6 first:pt-2 ${animate ? "rise" : ""}`} style={animate ? { animationDelay: `${rank * 120}ms` } : undefined}>
      <PersonAvatar initials={p.initials} hue={p.hue} photo={p.photo} />
      <div className="min-w-0 flex-1">
        <h3 className="flex items-center gap-1.5 text-base font-medium">
          <button
            type="button"
            onClick={onOpen}
            className="-my-2.5 rounded-sm py-2.5 text-left underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {p.name}
          </button>
          {p.verified && <BadgeCheck className="size-4 text-brand" aria-label="Verified" />}
        </h3>
        <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{p.headline}</p>
        <p className="mt-3 text-base leading-relaxed">{p.why}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Signals">
          {p.signals.map((s) => (
            <li key={s}>
              <Badge variant="muted" size="lg">
                {s}
              </Badge>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-2">
          {requested ? (
            <Button variant="outline" size="sm" onClick={onOpen} className="text-sm font-medium max-sm:h-11 text-success">
              <Check className="size-4" aria-hidden />
              Intro requested
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={onIntro} className="text-sm font-medium max-sm:h-11">
              Ask for an intro
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onSave} aria-pressed={saved} className="text-sm font-medium max-sm:h-11 aria-pressed:text-foreground">
            {saved ? <BookmarkSolid className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
            {saved ? "Saved" : "Save to list"}
          </Button>
        </div>
      </div>
    </li>
  );
}
