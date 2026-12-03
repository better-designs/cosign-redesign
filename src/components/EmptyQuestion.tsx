import { Button } from "@/components/ui/button";
import { suggestions } from "@/data";
import { LogoMark } from "./Logo";

/** A new question before anything is asked: the brand mark and three starting points. */
export function EmptyQuestion({ onAsk }: { onAsk: (text: string) => void }) {
  return (
    <div className="flex flex-col items-center pt-24 text-center animate-in fade-in duration-slow">
      <LogoMark className="size-10" />
      <h2 className="mt-5 text-2xl font-medium tracking-tight">Who do you want to meet?</h2>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {suggestions.map((s) => (
          <Button key={s} variant="outline" size="sm" className="rounded-full text-sm font-medium max-sm:h-11" onClick={() => onAsk(s)}>
            {s}
          </Button>
        ))}
      </div>
    </div>
  );
}
