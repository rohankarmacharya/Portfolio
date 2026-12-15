import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

export type SectionProps = ComponentProps<"section"> & {
  /** `soft` paints the alternate background band. */
  tone?: "default" | "soft";
  /** Less vertical padding from `sm` up. On phones every section uses the same padding. */
  compact?: boolean;
};

// Vertical padding by breakpoint. Phones get one tighter value for every section, so the gap
// between any two sections is the same (2 × 3.5rem); larger screens keep the roomier spacing.
const SECTION_PADDING = {
  default: "py-14 sm:py-20 lg:py-24",
  compact: "py-14 sm:py-16 lg:py-20",
} as const;

/** A full-width page band with the site's horizontal gutter. Pass `id` to make it a nav anchor. */
export default function Section({ tone = "default", compact = false, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "w-full scroll-mt-(--nav-offset) px-[6%] sm:px-[12%]",
        compact ? SECTION_PADDING.compact : SECTION_PADDING.default,
        tone === "soft" && "bg-bg-soft",
        className,
      )}
      {...props}
    />
  );
}
