import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Cosign Button: pill controls (--control-radius 999px), weight 500, glow call to action.
// Every size reaches 44px on phones.
// Light theme: #f5f5f5 bg, #4a4c52 text, black primary buttons
// Key trait: NO box-shadows on buttons — clean minimal border-only styling
// Primary: black fill (site uses oklab(0 0 0/0.8) ~ near-black), white text, fontWeight 600
// Secondary: light gray bg, dark text, 1px border, no shadow
// Radius: 12px throughout
// Transitions smooth (200ms)

const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-full text-sm font-medium",
    "outline-none transition-all duration-base ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-40",
    "active:scale-[0.98] motion-reduce:active:scale-100",
  ].join(" "),
  {
    variants: {
      variant: {
        // Primary: black fill — no shadow (luxeui's clean signature)
        default:
          "bg-primary text-primary-foreground " +
          "hover:bg-primary/80 active:bg-primary/70",

        // Secondary: light gray, 1px border, no shadow
        secondary:
          "bg-secondary text-secondary-foreground " +
          "hover:bg-accent hover:border-border/60",

        // Outline: border only — luxeui's minimal style
        outline:
          "border border-border-strong bg-background text-foreground " +
          "hover:bg-accent hover:border-border/80",

        // Ghost: no border, no shadow
        ghost:
          "text-muted-strong " +
          "hover:bg-accent hover:text-foreground",

        // Destructive
        destructive:
          "bg-destructive text-destructive-foreground " +
          "hover:bg-destructive/90",

        // Glow: Cosign's call to action, a white pill with the soft blue glow
        glow:
          "border border-border-strong bg-background text-foreground shadow-glow " +
          "hover:bg-surface-subtle",

        // Link
        link:
          "text-foreground underline-offset-4 hover:underline",

        // Muted
        muted:
          "bg-muted text-muted-foreground " +
          "hover:bg-accent hover:text-foreground",
      },
      size: {
        sm:      "h-9 px-4 max-sm:h-11",
        default: "h-10 px-5 max-sm:h-11",
        lg:      "h-11 px-6 text-base",
        xl:      "h-14 px-10 text-base",
        icon:    "size-10 max-sm:size-11",
        "icon-sm": "size-9 max-sm:size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        type={asChild ? undefined : "button"}
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
