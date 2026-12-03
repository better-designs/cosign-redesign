import { Button } from "@/components/ui/button";
import { SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { Person } from "@/data";
import { PersonAvatar } from "./PersonAvatar";

/** The people saved from any answer, each one a step from their profile. Renders inside a Sheet. */
export function SavedList({ people, onOpen }: { people: Person[]; onOpen: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-6">
      <SheetHeader className="pr-8 text-left">
        <SheetTitle className="text-xl font-medium tracking-tight">Saved people</SheetTitle>
        <SheetDescription>{people.length ? "Open a profile to ask for an intro." : "Save people from an answer to keep them here."}</SheetDescription>
      </SheetHeader>
      <ul className="flex flex-col divide-y divide-border">
        {people.map((p) => (
          <li key={p.id} className="flex items-center gap-3 py-3">
            <PersonAvatar initials={p.initials} hue={p.hue} photo={p.photo} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{p.name}</p>
              <p className="truncate text-sm text-muted-foreground">{p.headline}</p>
            </div>
            <Button variant="outline" size="sm" className="text-sm font-medium" onClick={() => onOpen(p.id)}>
              View
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
