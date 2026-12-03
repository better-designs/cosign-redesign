import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { AppSidebar } from "./components/AppSidebar";
import { Answer } from "./components/Answer";
import { Composer } from "./components/Composer";
import { Header } from "./components/Header";
import { ProfilePane } from "./components/ProfilePane";
import { askerContext, people, question, refinements, type Person } from "./data";

interface Turn {
  id: number;
  ask: string;
  summary: string;
  steps: string[];
  results: Person[];
}

const firstTurn: Turn = {
  id: 0,
  ask: question,
  steps: ["Read your profile", "Searched people", "Ranked 3 by founder and growth experience"],
  summary:
    "3 founders who scaled a product through growing pains like yours. Ranked on experience, since profiles rarely show stage.",
  results: people,
};

function turnFor(ask: string, tag?: string): Omit<Turn, "id"> {
  if (!tag) {
    return {
      ask,
      steps: ["Searched again"],
      summary: `The live product would run a new search for “${ask}”. This concept keeps the same three people.`,
      results: people,
    };
  }
  const hits = people.filter((p) => p.tags.includes(tag));
  return {
    ask,
    steps: ["Filtered these results"],
    summary: hits.length
      ? hits.length === 1
        ? "One person from the list above matches."
        : `${hits.length} people from the list above match.`
      : "Nobody in the list above matches. Try a wider question.",
    results: hits,
  };
}

/** Ask Cosign: conversations, the answer with ranked people, and the chosen profile. */
export default function App() {
  const [turns, setTurns] = useState<Turn[]>([firstTurn]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusDraft, setFocusDraft] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [requested, setRequested] = useState<Set<string>>(new Set());
  const [drawer, setDrawer] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  const selected = people.find((p) => p.id === selectedId) ?? null;
  const used = new Set(turns.map((t) => t.ask));

  useEffect(() => {
    if (turns.length > 1) end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns.length]);

  const ask = (text: string, tag?: string) => setTurns((t) => [...t, { id: t.length, ...turnFor(text, tag) }]);
  const open = (id: string, draft = false) => {
    setSelectedId(id);
    setFocusDraft(draft);
  };
  const toggle = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  };

  return (
    <div className="flex h-full flex-col">
      <Header onMenu={() => setDrawer(true)} />

      <div className="flex min-h-0 flex-1">
        <AppSidebar className="hidden lg:flex" />

        <main className="flex min-w-0 flex-1 flex-col">
          <h1 className="sr-only">Ask Cosign</h1>
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-2xl flex-col gap-12 px-4 pt-10 pb-12 sm:px-6">
              {turns.map((t, i) => (
                <section key={t.id} className="flex flex-col gap-8" aria-label={`Question ${i + 1}`}>
                  <div>
                    <Badge variant="muted" size="lg" className="text-foreground">
                      You
                    </Badge>
                    <p className="mt-3 text-base leading-relaxed">{t.ask}</p>
                    {i === 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 text-xs text-muted-foreground">From your profile</span>
                        {askerContext.map((c) => (
                          <Badge key={c.label} variant="outline" size="lg" className="border-border font-normal text-muted-foreground">
                            {c.label}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <Answer
                    {...t}
                    saved={saved}
                    requested={requested}
                    onOpen={(id) => open(id)}
                    onIntro={(id) => open(id, true)}
                    onSave={(id) => setSaved((s) => toggle(s, id))}
                  />
                </section>
              ))}
              <div ref={end} />
            </div>
          </div>

          <div className="shrink-0 bg-background px-4 pt-2 pb-4 sm:px-6">
            <div className="mx-auto max-w-2xl">
              <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="group" aria-label="Narrow the results">
                {refinements
                  .filter((r) => !used.has(r.label))
                  .map((r) => (
                    <Button key={r.id} variant="outline" size="sm" onClick={() => ask(r.label, r.tag)} className="shrink-0 rounded-full text-sm font-medium max-sm:h-11">
                      {r.label}
                    </Button>
                  ))}
              </div>
              <Composer onAsk={(text) => ask(text)} />
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Redesign concept by Better Design. Not affiliated with Cosign or a16z.
              </p>
            </div>
          </div>
        </main>
      </div>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {selected && (
            <ProfilePane
              key={selected.id}
              person={selected}
              focusDraft={focusDraft}
              requested={requested.has(selected.id)}
              onSend={() => setRequested((s) => new Set(s).add(selected.id))}
            />
          )}
        </SheetContent>
      </Sheet>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Conversations</SheetTitle>
          <AppSidebar className="w-full border-r-0" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
