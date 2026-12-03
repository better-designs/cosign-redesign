import { useState } from "react";
import { ArrowUp, Attachment } from "iconoir-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
    <form
      onSubmit={submit}
      className="flex items-center gap-1 rounded-full border border-border-strong bg-background p-1.5 focus-within:border-ring focus-within:ring-1 focus-within:ring-ring"
    >
      <Button variant="ghost" size="icon" aria-label="Add a file" className="rounded-full max-sm:size-11">
        <Attachment className="size-4" aria-hidden />
      </Button>
      <Input
        aria-label="Ask a follow-up"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask a follow-up"
        className="max-sm:h-11 min-w-0 flex-1 border-0 bg-transparent px-1 text-base focus-visible:ring-0"
      />
      <Button type="submit" size="icon" aria-label="Send" disabled={!text.trim()} className="rounded-full max-sm:size-11">
        <ArrowUp className="size-4" aria-hidden />
      </Button>
    </form>
  );
}
