import { useState } from "react";
import { ArrowUpIcon, PlusIcon } from "./icons";

/** Follow-up box. The question narrows the people already on screen. */
export function Composer({ onAsk }: { onAsk: (text: string) => void }) {
  const [text, setText] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAsk(text.trim());
    setText("");
  };
  return (
    <form onSubmit={submit} className="flex items-center gap-2 rounded-xl border border-line-strong bg-white p-1.5 pl-3 focus-within:border-ink-3">
      <button type="button" aria-label="Add a file" className="inline-flex size-8 items-center justify-center rounded-md text-ink-3 hover:bg-wash">
        <PlusIcon className="size-4" />
      </button>
      <label htmlFor="follow-up" className="sr-only">
        Follow-up question
      </label>
      <input
        id="follow-up"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Narrow these results"
        className="h-8 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-3"
      />
      <button
        type="submit"
        aria-label="Send"
        disabled={!text.trim()}
        className="inline-flex size-8 items-center justify-center rounded-md bg-ink text-white disabled:bg-line-strong"
      >
        <ArrowUpIcon className="size-4" />
      </button>
    </form>
  );
}
