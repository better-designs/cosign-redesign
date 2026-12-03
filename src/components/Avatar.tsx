/** Initials on a soft tinted block, sized in rem. */
export function Avatar({ initials, hue, size = "md" }: { initials: string; hue: number; size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "size-14 text-lg" : size === "sm" ? "size-7 text-[0.6875rem]" : "size-11 text-sm";
  return (
    <span
      aria-hidden
      className={`${cls} inline-flex shrink-0 items-center justify-center rounded-full font-medium`}
      style={{ background: `oklch(0.94 0.04 ${hue})`, color: `oklch(0.38 0.09 ${hue})` }}
    >
      {initials}
    </span>
  );
}
