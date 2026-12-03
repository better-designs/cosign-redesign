import { Menu, Search } from "iconoir-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogoMark } from "./Logo";

const nav = ["Ask", "Lists", "Discover", "Jobs"];

/** Top bar: brand, people search, main sections and the profile prompt. */
export function Header({ onMenu }: { onMenu: () => void }) {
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

        <div className="relative ml-6 hidden w-80 md:block">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input aria-label="Search people, companies, lists" placeholder="I'm looking for…" className="pl-10" />
        </div>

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
        <Avatar className="size-8" aria-label="Marvin Kaunda">
          <AvatarFallback className="bg-primary text-xs text-primary-foreground">MK</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
