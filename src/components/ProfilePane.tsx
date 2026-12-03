import { useEffect, useRef, useState } from "react";
import { draftIntro, type Person } from "../data";
import { Avatar } from "./Avatar";
import { CheckIcon, CloseIcon, SparkIcon, VerifiedIcon } from "./icons";

interface Props {
  person: Person;
  focusDraft: boolean;
  requested: boolean;
  onClose: () => void;
  onSend: () => void;
}

/** The chosen match in full, with an intro request you edit before it goes. */
export function ProfilePane({ person: p, focusDraft, requested, onClose, onSend }: Props) {
  const [draft, setDraft] = useState(() => draftIntro(p));
  const area = useRef<HTMLTextAreaElement>(null);
  const first = p.name.split(" ")[0];

  useEffect(() => {
    if (focusDraft && !requested) area.current?.focus();
  }, [focusDraft, requested, p.id]);

  return (
    <aside aria-label={`${p.name} profile`} className="flex h-full flex-col bg-white">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-line px-5">
        <span className="text-sm text-ink-3">Match profile</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="-mr-2 inline-flex size-9 items-center justify-center rounded-lg text-ink-2 hover:bg-wash"
        >
          <CloseIcon className="size-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6">
        <div className="flex items-center gap-4">
          <Avatar initials={p.initials} hue={p.hue} size="lg" />
          <div className="min-w-0">
            <h2 className="flex items-center gap-1.5 text-xl font-medium tracking-tight">
              {p.name}
              {p.verified && <VerifiedIcon className="size-4 text-accent" aria-label="Verified" />}
            </h2>
            <p className="mt-0.5 text-sm leading-snug text-ink-2">{p.headline}</p>
          </div>
        </div>

        <section className="mt-8">
          <h3 className="text-sm font-medium">Why they fit your question</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.why}</p>
        </section>

        <section className="mt-8">
          <h3 className="text-sm font-medium">Path</h3>
          <ol className="mt-3 border-l border-line">
            {p.path.map((step) => (
              <li key={step.company} className="relative pb-4 pl-4 last:pb-0">
                <span aria-hidden className="absolute top-1.5 -left-[0.1875rem] size-1.5 rounded-full bg-ink-3" />
                <p className="text-sm font-medium">{step.company}</p>
                <p className="text-sm text-ink-3">{step.role}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8 rounded-xl border border-line p-4" aria-labelledby="intro-h">
          <h3 id="intro-h" className="text-sm font-medium">
            Intro request to {first}
          </h3>
          {requested ? (
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ink-2">
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-ok" />
              Sent. You will get an email when {first} replies.
            </p>
          ) : (
            <>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-3">
                <SparkIcon className="size-3 text-accent" />
                Drafted from both profiles. Edit it before you send.
              </p>
              <label htmlFor="intro-draft" className="sr-only">
                Message to {first}
              </label>
              <textarea
                id="intro-draft"
                ref={area}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={7}
                className="mt-3 w-full resize-none rounded-lg border border-line-strong bg-white p-3 text-sm leading-relaxed text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
              <button
                type="button"
                onClick={onSend}
                disabled={!draft.trim()}
                className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-lg bg-ink text-sm font-medium text-white hover:bg-ink/90 disabled:opacity-40"
              >
                Send request to {first}
              </button>
            </>
          )}
        </section>
      </div>
    </aside>
  );
}
