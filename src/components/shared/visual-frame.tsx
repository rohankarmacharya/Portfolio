"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

import useIsOnScreen from "@/hooks/use-is-on-screen";
import { cn } from "@/lib/utils/classnames";

export type VisualFrameProps = {
  children: ReactNode;
  className?: string;
  aspect?: string;
};

/**
 * Consistent glass frame every per-project generative visual renders inside,
 * so five very different SVGs still read as one system. The visual is only mounted while the
 * frame is on screen, because its endless animations run in JavaScript every frame.
 */
export default function VisualFrame({ children, className, aspect = "aspect-[4/3]" }: VisualFrameProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isOnScreen = useIsOnScreen(ref);

  return (
    <div className={cn("glass-panel relative overflow-hidden rounded-3xl", aspect, className)}>
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-fg) 1px, transparent 1px), linear-gradient(90deg, var(--color-fg) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Soft accent glow: a gradient, since a large blur filter is slow to repaint on older phones. */}
      <div className="absolute inset-0 bg-radial-[ellipse_farthest-corner] from-accent/10 to-transparent to-70%" />
      <svg ref={ref} viewBox="0 0 200 150" className="relative h-full w-full">
        {isOnScreen && children}
      </svg>
    </div>
  );
}
