import { recent, pinned } from "../data";
import { PinIcon, PlusIcon, SearchIcon } from "./icons";

/** Conversation list: new chat, pinned pages, then recent questions with full titles. */
export function Sidebar() {
  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <button
        type="button"
        className="flex h-9 items-center justify-center gap-2 rounded-lg bg-ink text-sm font-medium text-white hover:bg-ink/90"
      >
        <PlusIcon className="size-4" />
        New question
      </button>

      <label className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink-3">
        <SearchIcon className="size-4" />
        <input placeholder="Search questions" className="h-full w-full bg-transparent text-ink outline-none placeholder:text-ink-3" />
      </label>

      <section aria-labelledby="pinned-h">
        <h2 id="pinned-h" className="px-2 pb-1 text-xs font-medium text-ink-3">
          Pinned
        </h2>
        <ul>
          {pinned.map((p) => (
            <li key={p}>
              <a href="#" className="flex h-9 items-center gap-2.5 rounded-lg px-2 text-sm text-ink-2 hover:bg-wash hover:text-ink">
                <PinIcon className="size-4 text-ink-3" />
                {p}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recent-h">
        <h2 id="recent-h" className="px-2 pb-1 text-xs font-medium text-ink-3">
          Recent
        </h2>
        <ul>
          {recent.map((c) => (
            <li key={c.id}>
              <a
                href="#"
                aria-current={c.active ? "page" : undefined}
                className="flex min-h-9 items-center rounded-lg px-2 py-1.5 text-sm leading-snug text-ink-2 hover:bg-wash hover:text-ink aria-[current=page]:bg-wash aria-[current=page]:font-medium aria-[current=page]:text-ink"
              >
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-auto px-2 text-xs leading-relaxed text-ink-3">
        Made with love by <span className="font-medium text-ink-2">a16z</span>
      </p>
    </div>
  );
}
