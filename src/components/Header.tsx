import { LogoMark, MenuIcon, SearchIcon } from "./icons";

const nav = ["Ask", "Lists", "Discover", "Jobs"];

/** Top bar: brand, people search, main sections and the profile prompt. */
export function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b border-line px-4 lg:px-6">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open conversations"
        className="-ml-1 inline-flex size-9 items-center justify-center rounded-lg text-ink-2 hover:bg-wash lg:hidden"
      >
        <MenuIcon className="size-5" />
      </button>
      <a href="#" className="flex items-center gap-2 text-ink">
        <LogoMark className="size-6" />
        <span className="text-lg font-medium tracking-tight">Cosign</span>
      </a>

      <label className="ml-4 hidden h-9 w-72 items-center gap-2 rounded-lg bg-wash px-3 text-sm text-ink-3 md:flex">
        <SearchIcon className="size-4" />
        <input
          placeholder="Search people, companies, lists"
          className="h-full w-full bg-transparent text-ink outline-none placeholder:text-ink-3"
        />
      </label>

      <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
        {nav.map((n) => (
          <a
            key={n}
            href="#"
            aria-current={n === "Ask" ? "page" : undefined}
            className="rounded-lg px-3 py-1.5 text-sm text-ink-2 hover:bg-wash hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-ink"
          >
            {n}
          </a>
        ))}
      </nav>

      <a
        href="#"
        className="glow ml-auto hidden h-9 items-center rounded-lg border border-line-strong bg-white px-3.5 text-sm font-medium md:ml-3 md:inline-flex"
      >
        Set up your profile
      </a>
      <span
        aria-label="Marvin Kaunda"
        className="ml-auto inline-flex size-8 items-center justify-center rounded-full bg-ink text-xs font-medium text-white md:ml-2"
      >
        MK
      </span>
    </header>
  );
}
