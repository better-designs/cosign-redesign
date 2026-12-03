import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const sizes = { xs: "size-6 text-[0.625rem]", sm: "size-8 text-xs", md: "size-11 text-sm", lg: "size-14 text-lg" };

/** A person's photo on the design system Avatar, with tinted initials when there is no photo. */
export function PersonAvatar({ initials, hue = 0, photo, size = "md" }: { initials: string; hue?: number; photo?: string; size?: keyof typeof sizes }) {
  return (
    <Avatar className={sizes[size]} aria-hidden>
      {photo && <AvatarImage src={photo} alt="" />}
      <AvatarFallback
        className="text-inherit"
        style={hue ? { background: `oklch(0.94 0.04 ${hue})`, color: `oklch(0.38 0.09 ${hue})` } : undefined}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
