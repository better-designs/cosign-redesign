import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Check, Sparks } from "iconoir-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { draftIntro, type Person } from "@/data";
import { PersonAvatar } from "./PersonAvatar";

interface Props {
  person: Person;
  focusDraft: boolean;
  requested: boolean;
  onSend: () => void;
}

/** The chosen match in full, with an intro request you edit before it goes. Renders inline on wide screens and in a Sheet below them. */
export function ProfilePane({ person: p, focusDraft, requested, onSend }: Props) {
  const [draft, setDraft] = useState(() => draftIntro(p));
  const area = useRef<HTMLTextAreaElement>(null);
  const first = p.name.split(" ")[0];

  useEffect(() => {
    if (focusDraft && !requested) area.current?.focus();
  }, [focusDraft, requested, p.id]);

  return (
    <div className="flex h-full flex-col gap-8 overflow-y-auto">
      <div className="flex items-center gap-4 pr-10">
        <PersonAvatar initials={p.initials} hue={p.hue} photo={p.photo} size="lg" />
        <div className="min-w-0">
          <h2 className="flex items-center gap-1.5 text-xl font-medium tracking-tight">
            {p.name}
            {p.verified && <BadgeCheck className="size-4 text-brand" aria-label="Verified" />}
          </h2>
          <p className="mt-0.5 text-sm leading-snug text-muted-strong">{p.headline}</p>
        </div>
      </div>

      <section className="rounded-xl bg-accent-subtle px-4 py-3">
        <h3 className="flex items-center gap-1.5 text-xs font-medium text-brand">
          <Sparks className="size-3.5" aria-hidden />
          Why they fit your question
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-foreground">{p.why}</p>
      </section>

      <section aria-labelledby="intro-h">
        <h3 id="intro-h" className="text-sm font-medium">
          Intro request to {first}
        </h3>
        {requested ? (
          <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
            Sent. You will get an email when {first} replies.
          </p>
        ) : (
          <>
            <p className="mt-1 text-xs text-muted-foreground">Drafted from both profiles. Edit it before you send.</p>
            <Textarea
              ref={area}
              aria-label={`Message to ${first}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={6}
              className="mt-3 resize-none leading-relaxed"
            />
            <Button onClick={onSend} disabled={!draft.trim()} className="mt-3 w-full">
              Send request to {first}
            </Button>
          </>
        )}
      </section>

      <Separator />

      <section>
        <h3 className="text-sm font-medium">Path</h3>
        <ol className="mt-3 flex flex-col gap-3">
          {p.path.map((step) => (
            <li key={step.company}>
              <p className="text-sm font-medium">{step.company}</p>
              <p className="text-sm text-muted-foreground">{step.role}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
