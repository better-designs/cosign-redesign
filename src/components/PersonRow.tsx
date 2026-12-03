import type { Person } from "../data";
import { Avatar } from "./Avatar";
import { BookmarkIcon, CheckIcon, VerifiedIcon } from "./icons";

interface Props {
  person: Person;
  rank: number;
  selected: boolean;
  saved: boolean;
  requested: boolean;
  onOpen: () => void;
  onIntro: () => void;
  onSave: () => void;
}

/** One match: who they are, why they fit, and the two things you can do next. */
export function PersonRow({ person: p, rank, selected, saved, requested, onOpen, onIntro, onSave }: Props) {
  return (
    <li
      className={`rise relative grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-b border-line px-4 py-5 last:border-b-0 sm:px-5 ${
        selected ? "bg-accent-soft" : "hover:bg-wash"
      }`}
      style={{ animationDelay: `${rank * 60}ms` }}
    >
      <Avatar initials={p.initials} hue={p.hue} />
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpen}
            aria-pressed={selected}
            className="text-left text-base font-medium text-ink after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-accent"
          >
            {p.name}
          </button>
          {p.verified && <VerifiedIcon className="size-4 text-accent" aria-label="Verified" />}
        </div>
        <p className="mt-0.5 text-sm leading-snug text-ink-2">{p.headline}</p>
      </div>

      <div className="col-span-2 sm:col-start-2 sm:col-span-1">
        <p className="text-sm leading-relaxed text-ink">{p.why}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Signals">
          {p.signals.map((s) => (
            <li key={s} className="rounded-md border border-line bg-white px-2 py-0.5 text-xs text-ink-2">
              {s}
            </li>
          ))}
        </ul>
        <div className="relative z-10 mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onIntro}
            disabled={requested}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm font-medium text-ink hover:border-ink-3 disabled:border-line disabled:text-ok"
          >
            {requested ? (
              <>
                <CheckIcon className="size-4" /> Intro requested
              </>
            ) : (
              "Ask for an intro"
            )}
          </button>
          <button
            type="button"
            onClick={onSave}
            aria-pressed={saved}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg ps-2.5 pe-3 text-sm text-ink-2 hover:bg-wash hover:text-ink aria-pressed:text-ink"
          >
            <BookmarkIcon filled={saved} className="size-4" />
            {saved ? "Saved" : "Save to list"}
          </button>
        </div>
      </div>
    </li>
  );
}
