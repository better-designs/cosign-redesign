import { useState } from "react";
import { Bookmark, Compass, Group, Plus, Search, TriangleFlag, User } from "iconoir-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { pinned } from "@/data";

const pinIcons = { goals: TriangleFlag, me: User, discover: Compass, network: Group };

interface Props {
  conversations: { id: string; title: string }[];
  activeId: string | null;
  savedCount: number;
  onNew: () => void;
  onSelect: (id: string) => void;
  onOpenSaved: () => void;
  className?: string;
}

/** Conversations: a new question, search, pinned pages, the saved list and recent questions. */
export function AppSidebar({ conversations, activeId, savedCount, onNew, onSelect, onOpenSaved, className }: Props) {
  const [filter, setFilter] = useState("");
  const q = filter.trim().toLowerCase();
  const recent = conversations.filter((c) => c.title.toLowerCase().includes(q));
  const pins = pinned.filter((p) => p.label.toLowerCase().includes(q));

  return (
    <Sidebar aria-label="Conversations" className={cn("w-64 shrink-0", className)}>
      <SidebarHeader className="h-auto flex-col items-stretch gap-2 border-b-0 px-3 pt-5 pb-2">
        <Button className="w-full" onClick={onNew}>
          <Plus className="size-4" aria-hidden />
          New question
        </Button>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            aria-label="Search questions"
            placeholder="Search questions"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10"
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-5">
        <SidebarGroup className="px-3">
          <SidebarGroupLabel>Pinned</SidebarGroupLabel>
          <SidebarItem
            icon={<Bookmark aria-hidden />}
            onClick={onOpenSaved}
            badge={savedCount > 0 ? <Badge variant="muted" size="sm">{savedCount}</Badge> : undefined}
          >
            Saved people
          </SidebarItem>
          {pins.map((p) => {
            const Icon = pinIcons[p.icon];
            return (
              <SidebarItem key={p.label} icon={<Icon aria-hidden />}>
                {p.label}
              </SidebarItem>
            );
          })}
        </SidebarGroup>
        <SidebarGroup className="px-3">
          <SidebarGroupLabel>Recent</SidebarGroupLabel>
          {recent.map((c) => (
            <SidebarItem key={c.id} active={c.id === activeId} onClick={() => onSelect(c.id)}>
              {c.title}
            </SidebarItem>
          ))}
          {recent.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">No questions match.</p>}
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t-0 px-6 pb-5 text-xs text-muted-foreground">
        Made with love by <span className="font-medium text-foreground">a16z</span>
      </SidebarFooter>
    </Sidebar>
  );
}
