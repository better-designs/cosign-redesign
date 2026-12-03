import { Menu, Search } from "iconoir-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { me } from "@/data";
import { LogoMark } from "./Logo";
import { PersonAvatar } from "./PersonAvatar";

const nav = ["Ask", "Lists", "Discover", "Jobs"];

/** Top bar: brand, people search, main sections and the profile prompt. Enter in the search opens a person or asks Cosign. */
export function Header({ onMenu, onSearch }: { onMenu: () => void; onSearch: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <header className="shrink-0 border-b border-border">
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        <Button variant="ghost" size="icon" onClick={onMenu} aria-label="Open conversations" className="lg:hidden max-sm:size-11">
          <Menu className="size-5" aria-hidden />
        </Button>
        <a href="#" className="flex items-center gap-2 text-foreground">
          <LogoMark className="size-6" />
          <span className="text-xl font-medium tracking-tight">Cosign</span>
        </a>

        <form
          role="search"
          className="relative ml-6 hidden w-80 md:block"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            onSearch(text.trim());
            setText("");
          }}
        >
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            aria-label="Search people, companies, lists"
            placeholder="I'm looking for…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="pl-10"
          />
        </form>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Button
              key={n}
              asChild
              variant="ghost"
              size="sm"
              className="font-normal aria-[current=page]:font-medium aria-[current=page]:text-foreground"
            >
              <a href="#" aria-current={n === "Ask" ? "page" : undefined}>
                {n}
              </a>
            </Button>
          ))}
        </nav>

        <Button asChild variant="outline" size="sm" className="ml-auto shadow-glow max-sm:h-11 md:ml-3">
          <a href="#">Set up your profile</a>
        </Button>
        <span aria-label={me.name} role="img">
          <PersonAvatar initials={me.initials} photo={me.photo} size="sm" />
        </span>
      </div>
    </header>
  );
}
