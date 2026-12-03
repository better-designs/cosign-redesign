import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const sizes = { sm: "size-8 text-xs", md: "size-11 text-sm", lg: "size-14 text-lg" };

/** A person's initials on the design system Avatar, tinted by the hue in their record. */
export function PersonAvatar({ initials, hue, size = "md" }: { initials: string; hue: number; size?: keyof typeof sizes }) {
  return (
    <Avatar className={sizes[size]} aria-hidden>
      <AvatarFallback
        className="text-inherit"
        style={{ background: `oklch(0.94 0.04 ${hue})`, color: `oklch(0.38 0.09 ${hue})` }}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
