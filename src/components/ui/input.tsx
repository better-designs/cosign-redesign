import * as React from "react";

import { cn } from "@/lib/utils";

// Concept-001 Pebble Input
// White pebble field on lavender bg, generous radius (16px), hairline ring + subtle inset highlight.
// Focus: vivid red ring glow, mirroring Concept 1's accent dot.

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** `bare` drops the field's own surface, for an input set inside a composite field such as a chat composer. */
  variant?: "default" | "bare"
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, variant = "default", ...props }, ref) => {
    if (variant === "bare") {
      return (
        <input
          type={type}
          className={cn(
            "flex h-11 w-full min-w-0 bg-transparent px-1 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          {...props}
        />
      )
    }
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-[calc(var(--radius)*0.75)] bg-card px-4 py-3 text-sm text-foreground",
          "shadow-[var(--shadow-input)]",
          "placeholder:text-muted-foreground",
          "transition-all duration-fast",
          "hover:shadow-[var(--shadow-input-hover)]",
          "focus-visible:outline-none focus-visible:shadow-[var(--shadow-input-focus)]",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
