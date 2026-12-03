import { useEffect, useRef, useState } from "react";
import { Answer } from "./components/Answer";
import { Composer } from "./components/Composer";
import { Header } from "./components/Header";
import { ProfilePane } from "./components/ProfilePane";
import { Sidebar } from "./components/Sidebar";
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSelectedId(null);
      setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
        <nav aria-label="Conversations" className="hidden w-64 shrink-0 border-r border-line lg:block">
          <Sidebar />
        </nav>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 pt-8 pb-10 sm:px-6">
              <h1 className="sr-only">Ask Cosign</h1>
              {turns.map((t, i) => (
                <section key={t.id} className="flex flex-col gap-6" aria-label={`Question ${i + 1}`}>
                  <div className="flex gap-3">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-medium text-white">
                      MK
                    </span>
                    <div className="min-w-0">
                      <p className="flex h-8 items-center text-sm font-medium">Marvin Kaunda</p>
                      <p className="text-[0.9375rem] leading-relaxed">{t.ask}</p>
                      {i === 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="text-xs text-ink-3">From your profile</span>
                          {askerContext.map((c) => (
                            <span key={c.label} className="rounded-md bg-wash px-2 py-0.5 text-xs text-ink-2">
                              {c.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <Answer
                    {...t}
                    selectedId={selectedId}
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

          <div className="shrink-0 border-t border-line bg-white px-4 pt-3 pb-4 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Narrow the results">
                {refinements
                  .filter((r) => !used.has(r.label))
                  .map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => ask(r.label, r.tag)}
                      className="h-8 shrink-0 rounded-full border border-line-strong px-3 text-sm text-ink-2 hover:border-ink-3 hover:text-ink"
                    >
                      {r.label}
                    </button>
                  ))}
              </div>
              <Composer onAsk={(text) => ask(text)} />
              <p className="mt-2 text-center text-xs text-ink-3">
                Redesign concept by Better Design. Not affiliated with Cosign or a16z.
              </p>
            </div>
          </div>
        </main>

        {selected && (
          <>
            <div className="fixed inset-0 z-30 bg-ink/20 xl:hidden" onClick={() => setSelectedId(null)} aria-hidden />
            <div className="fixed inset-y-0 right-0 z-40 w-full max-w-md border-l border-line shadow-xl xl:static xl:z-auto xl:w-[26rem] xl:max-w-none xl:shrink-0 xl:shadow-none">
              <ProfilePane
                key={selected.id}
                person={selected}
                focusDraft={focusDraft}
                requested={requested.has(selected.id)}
                onClose={() => setSelectedId(null)}
                onSend={() => setRequested((s) => new Set(s).add(selected.id))}
              />
            </div>
          </>
        )}
      </div>

      {drawer && (
        <>
          <div className="fixed inset-0 z-30 bg-ink/20 lg:hidden" onClick={() => setDrawer(false)} aria-hidden />
          <nav aria-label="Conversations" className="fixed inset-y-0 left-0 z-40 w-72 border-r border-line bg-white shadow-xl lg:hidden">
            <Sidebar />
          </nav>
        </>
      )}
    </div>
  );
}
