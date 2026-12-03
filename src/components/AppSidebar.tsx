import { Plus, Pin, Search } from "iconoir-react";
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
import { pinned, recent } from "@/data";

/** Conversations: a new question, search, pinned pages and recent questions with full titles. */
export function AppSidebar({ className }: { className?: string }) {
  return (
    <Sidebar aria-label="Conversations" className={cn("w-64 shrink-0", className)}>
      <SidebarHeader className="h-auto flex-col items-stretch gap-2 border-b-0 px-3 pt-5 pb-2">
        <Button className="w-full">
          <Plus className="size-4" aria-hidden />
          New question
        </Button>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input aria-label="Search questions" placeholder="Search questions" className="pl-10" />
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-5">
        <SidebarGroup className="px-3">
          <SidebarGroupLabel>Pinned</SidebarGroupLabel>
          {pinned.map((p) => (
            <SidebarItem key={p} icon={<Pin aria-hidden />}>
              {p}
            </SidebarItem>
          ))}
        </SidebarGroup>
        <SidebarGroup className="px-3">
          <SidebarGroupLabel>Recent</SidebarGroupLabel>
          {recent.map((c) => (
            <SidebarItem key={c.id} active={c.active}>
              {c.title}
            </SidebarItem>
          ))}
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t-0 px-6 pb-5 text-xs text-muted-foreground">
        Made with love by <span className="font-medium text-foreground">a16z</span>
      </SidebarFooter>
    </Sidebar>
  );
}
