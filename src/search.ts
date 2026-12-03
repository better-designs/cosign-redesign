import { people, type Person } from "./data";

/** One question and Cosign's answer to it. */
export interface Turn {
  id: string;
  ask: string;
  steps: string[];
  summary: string;
  results: Person[];
  /** False until the answer has played in once; it then shows at once. */
  played: boolean;
}

const stop = new Set(["a", "an", "and", "the", "who", "have", "has", "of", "in", "on", "at", "for", "to", "like", "find", "me", "our", "ours", "with", "people", "someone", "is", "are", "what", "that"]);

/** Splits a question into the words worth matching, cut to a short stem so "founders" finds "founder". */
function words(text: string) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9→]+/)
    .filter((w) => w.length > 2 && !stop.has(w))
    .map((w) => w.slice(0, 6));
}

/** Ranks the sample people against a question by how many of its words their profile holds. */
export function searchPeople(text: string): Person[] {
  const terms = words(text);
  return people
    .map((p) => {
      const hay = [p.name, p.headline, p.why, ...p.signals, ...p.tags, ...p.path.flatMap((s) => [s.company, s.role])].join(" ").toLowerCase();
      return { p, score: terms.filter((t) => hay.includes(t)).length };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);
}

/** Finds a person by name, for the header search. */
export function findPerson(text: string): Person | undefined {
  const q = text.trim().toLowerCase();
  return q.length > 2 ? people.find((p) => p.name.toLowerCase().includes(q)) : undefined;
}

let seq = 0;
const nextId = () => `t${++seq}`;

const count = (n: number) => (n === 1 ? "1 person" : `${n} people`);

/** A new search over everyone in the sample. */
export function searchTurn(ask: string): Turn {
  const hits = searchPeople(ask);
  return {
    id: nextId(),
    ask,
    played: false,
    steps: ["Read your profile", "Searched people", hits.length ? `Ranked ${hits.length} by fit` : "Ranked results"],
    summary: hits.length
      ? `${count(hits.length)} whose experience matches your question, best fit first.`
      : "Nobody in this sample matches yet. The live product searches everyone on Cosign.",
    results: hits,
  };
}

/** A follow-up that narrows the people already on screen, by tag or by the words typed. */
export function narrowTurn(ask: string, previous: Person[], tag?: string): Turn {
  const pool = previous.length ? previous : people;
  const everyone = searchPeople(ask);
  const typed = new Set(everyone.map((p) => p.id));
  const hits = pool.filter((p) => (tag ? p.tags.includes(tag) : typed.has(p.id)));
  // A typed question that misses the list on screen widens to everyone.
  if (!tag && !hits.length && everyone.length) {
    return {
      id: nextId(),
      ask,
      played: false,
      steps: ["Read the list above", "Searched everyone", `Ranked ${everyone.length} by fit`],
      summary: `Nobody above matched, so Cosign searched everyone: ${count(everyone.length)} ${everyone.length === 1 ? "fits" : "fit"}.`,
      results: everyone,
    };
  }
  return {
    id: nextId(),
    ask,
    played: false,
    steps: ["Read the list above", hits.length ? `Kept ${count(hits.length)}` : "Kept nobody"],
    summary: hits.length
      ? `${count(hits.length)} from the list above ${hits.length === 1 ? "matches" : "match"}.`
      : "Nobody in the list above matches. Try a wider question.",
    results: hits,
  };
}

/** The question the page opens on, with the answer Cosign gave. */
export function firstTurn(ask: string): Turn {
  return {
    id: nextId(),
    ask,
    played: false,
    steps: ["Read your profile", "Searched people", "Ranked 3 by founder and growth experience"],
    summary: "3 founders who scaled a product through growing pains like yours. Ranked on experience, since profiles rarely show stage.",
    results: people,
  };
}
