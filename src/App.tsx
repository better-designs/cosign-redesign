import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Xmark } from "iconoir-react";
import { useMediaQuery } from "./components/useMediaQuery";
import { AppSidebar } from "./components/AppSidebar";
import { Answer } from "./components/Answer";
import { Composer } from "./components/Composer";
import { EmptyQuestion } from "./components/EmptyQuestion";
import { Header } from "./components/Header";
import { PersonAvatar } from "./components/PersonAvatar";
import { ProfilePane } from "./components/ProfilePane";
import { SavedList } from "./components/SavedList";
import { askerContext, me, people, question, recent, refinements } from "./data";
import { findPerson, firstTurn, narrowTurn, searchTurn, type Turn } from "./search";
import { Badge } from "@/components/ui/badge";

interface Conversation {
  id: string;
  title: string;
  turns: Turn[];
}

const seed: Conversation[] = recent.map((c, i) => ({
  id: c.id,
  title: c.title,
  turns: i === 0 ? [firstTurn(question)] : [searchTurn(c.title)],
}));

let newId = 0;
const noop = () => {};

/** Ask Cosign: conversations, answers that play in, the chosen profile and the saved list. */
export default function App() {
  const [conversations, setConversations] = useState<Conversation[]>(seed);
  const [activeId, setActiveId] = useState<string | null>(seed[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusDraft, setFocusDraft] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [requested, setRequested] = useState<Set<string>>(new Set());
  const [drawer, setDrawer] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery("(min-width: 80rem)");

  const active = conversations.find((c) => c.id === activeId) ?? null;
  const turns = active?.turns ?? [];
  const last = turns.at(-1);
  const busy = turns.some((t) => !t.played);
  const used = new Set(turns.map((t) => t.ask));
  const selected = people.find((p) => p.id === selectedId) ?? null;

  const follow = useCallback(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  const update = (id: string, fn: (c: Conversation) => Conversation) =>
    setConversations((cs) => cs.map((c) => (c.id === id ? fn(c) : c)));

  const markPlayed = (cid: string, tid: string) =>
    update(cid, (c) => ({ ...c, turns: c.turns.map((t) => (t.id === tid ? { ...t, played: true } : t)) }));

  /** A new conversation that starts with this question. */
  const startConversation = (text: string) => {
    const id = `n${++newId}`;
    setConversations((cs) => [{ id, title: text, turns: [searchTurn(text)] }, ...cs.filter((c) => c.turns.length)]);
    setActiveId(id);
  };

  /** A question typed in the composer or picked from the chips. */
  const ask = (text: string, tag?: string) => {
    if (!active || !last) return startConversation(text);
    update(active.id, (c) => ({ ...c, turns: [...c.turns, narrowTurn(text, last.results, tag)] }));
  };

  const newQuestion = () => {
    const id = `n${++newId}`;
    setConversations((cs) => [{ id, title: "New question", turns: [] }, ...cs.filter((c) => c.turns.length)]);
    setActiveId(id);
    setDrawer(false);
  };

  // An empty conversation takes its first question in place rather than creating another one.
  const askHere = (text: string, tag?: string) => {
    if (active && !turns.length) {
      update(active.id, (c) => ({ ...c, title: text, turns: [searchTurn(text)] }));
      return;
    }
    ask(text, tag);
  };

  const open = (id: string, draft = false) => {
    setSavedOpen(false);
    setSelectedId(id);
    setFocusDraft(draft);
  };

  const headerSearch = (text: string) => {
    const person = findPerson(text);
    if (person) open(person.id);
    else startConversation(text);
  };

  const toggle = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  };

  const sidebarProps = {
    conversations: conversations.filter((c) => c.turns.length || c.id === activeId),
    activeId,
    savedCount: saved.size,
    onNew: newQuestion,
    onSelect: (id: string) => {
      setActiveId(id);
      setDrawer(false);
    },
    onOpenSaved: () => {
      setSavedOpen(true);
      setDrawer(false);
    },
  };

  return (
    <div className="flex h-full flex-col">
      <Header onMenu={() => setDrawer(true)} onSearch={headerSearch} />

      <div className="flex min-h-0 flex-1">
        <AppSidebar {...sidebarProps} className="hidden lg:flex" />

        <main className="flex min-w-0 flex-1 flex-col">
          <h1 className="sr-only">Ask Cosign</h1>
          <div ref={scroller} className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-2xl flex-col gap-14 px-4 pt-12 pb-16 sm:px-6">
              {!turns.length && <EmptyQuestion onAsk={askHere} />}
              {active &&
                turns.map((t, i) => (
                  <section key={t.id} className="flex flex-col gap-8" aria-label={`Question ${i + 1}`}>
                    <div className="animate-in fade-in slide-in-from-bottom-1 duration-base">
                      <h2 className={i === 0 ? "text-2xl font-medium leading-snug tracking-tight" : "text-lg font-medium leading-snug"}>{t.ask}</h2>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <PersonAvatar initials={me.initials} photo={me.photo} size="xs" />
                          {i === 0 && active.id === seed[0].id ? "Asked with your profile" : "You asked"}
                        </span>
                        {i === 0 &&
                          active.id === seed[0].id &&
                          askerContext.map((c) => (
                            <Badge key={c.label} variant="outline" size="lg">
                              {c.label}
                            </Badge>
                          ))}
                      </div>
                    </div>
                    <Answer
                      key={`${active.id}-${t.id}`}
                      turn={t}
                      selectedId={selectedId}
                      saved={saved}
                      requested={requested}
                      onOpen={(id) => open(id)}
                      onIntro={(id) => open(id, true)}
                      onSave={(id) => setSaved((s) => toggle(s, id))}
                      onPlayed={() => markPlayed(active.id, t.id)}
                      onProgress={i > 0 ? follow : noop}
                    />
                  </section>
                ))}
            </div>
          </div>

          <div className="relative shrink-0 bg-background px-4 pt-2 pb-4 sm:px-6">
            {/* Content fades out above the composer instead of stopping at a hard edge. */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full h-16 bg-linear-to-t from-background to-transparent" />
            <div className="mx-auto max-w-2xl">
              {last && last.results.length > 1 && !busy && (
                <div
                  className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 animate-in fade-in duration-base sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
                  role="group"
                  aria-label="Narrow the results"
                >
                  {refinements
                    .filter((r) => !used.has(r.label))
                    .map((r) => (
                      <Button
                        key={r.id}
                        variant="outline"
                        size="sm"
                        onClick={() => askHere(r.label, r.tag)}
                        className="shrink-0"
                      >
                        {r.label}
                      </Button>
                    ))}
                </div>
              )}
              <Composer onAsk={askHere} busy={busy} placeholder={turns.length ? "Ask a follow-up" : "Ask Cosign"} />
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Redesign concept by Better Design. Not affiliated with Cosign or a16z.
              </p>
            </div>
          </div>
        </main>

        {wide && selected && (
          <aside aria-label={`${selected.name} profile`} className="relative w-104 shrink-0 overflow-y-auto border-l border-line px-6 py-8 animate-in fade-in slide-in-from-right-4 duration-base">
            <Button variant="ghost" size="icon-sm" aria-label="Close profile" onClick={() => setSelectedId(null)} className="absolute top-6 right-4">
              <Xmark className="size-4" aria-hidden />
            </Button>
            <ProfilePane
              key={selected.id}
              person={selected}
              focusDraft={focusDraft}
              requested={requested.has(selected.id)}
              onSend={() => setRequested((s) => new Set(s).add(selected.id))}
            />
          </aside>
        )}
      </div>

      <Sheet open={!wide && !!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full sm:max-w-md" aria-describedby={undefined}>
          {selected && <SheetTitle className="sr-only">{selected.name}</SheetTitle>}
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

      <Sheet open={savedOpen} onOpenChange={setSavedOpen}>
        <SheetContent className="w-full sm:max-w-md">
          <SavedList people={people.filter((p) => saved.has(p.id))} onOpen={(id) => open(id)} />
        </SheetContent>
      </Sheet>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">Conversations</SheetTitle>
          <AppSidebar {...sidebarProps} className="w-full border-r-0" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
