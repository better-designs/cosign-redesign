import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Cosign Badge: soft pills on the neutral surface; brand is the blue tint for verified or AI marks.

const badgeVariants = cva(
  [
    "inline-flex items-center justify-center rounded-full",
    "font-medium transition-colors duration-base",
    "border border-transparent",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-surface text-muted-strong",
        primary:
          "bg-primary text-primary-foreground",
        outline:
          "bg-transparent text-muted-strong border-line",
        muted:
          "bg-surface-subtle text-muted-foreground border-line",
        brand:
          "bg-accent-subtle text-brand",
      },
      size: {
        sm:      "h-4 px-2 text-[0.625rem]",
        default: "h-5 px-2.5 text-xs",
        lg:      "h-6 px-3 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size, className }))} {...props} />
  )
}

export { Badge, badgeVariants }
