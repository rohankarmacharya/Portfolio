"use client";

import React, { useEffect, useRef } from "react";

import { cn } from "@/lib/utils/classnames";

/**
 * Shared ambient signature background: layered soft aurora glows.
 * Pure transform/opacity animation (no canvas/particles) so it stays cheap.
 * When `interactive`, a soft glow tracks the pointer via a CSS variable,
 * updated through rAF so it never fires on every raw mousemove event.
 */
export type AuroraBackgroundProps = {
  interactive?: boolean;
  className?: string;
};

const AuroraBackground = ({ interactive = false, className }: AuroraBackgroundProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (!interactive) return;
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--pointer-x", `${x}%`);
        el.style.setProperty("--pointer-y", `${y}%`);
        frame.current = null;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [interactive]);

  return (
    <div ref={ref} className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {/* Radial gradients, not blurred circles: a large blur filter that moves has to be repainted
          every frame, which made older phones stutter. The drift is transform only. */}
      <div className="animate-aurora-1 absolute top-[-10%] left-[10%] h-[42rem] w-[42rem] bg-radial-[ellipse_farthest-corner] from-accent/25 to-transparent to-70%" />
      <div className="animate-aurora-2 absolute top-[15%] right-[5%] h-[34rem] w-[34rem] bg-radial-[ellipse_farthest-corner] from-accent-2/20 to-transparent to-70%" />
      <div className="animate-aurora-3 absolute bottom-[-15%] left-[30%] h-[36rem] w-[36rem] bg-radial-[ellipse_farthest-corner] from-accent/15 to-transparent to-70%" />

      {interactive && (
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 dark:opacity-60"
          style={{
            background:
              "radial-gradient(600px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), var(--color-accent-soft), transparent 70%)",
          }}
        />
      )}

      <div className="noise-overlay" />
    </div>
  );
};

export default AuroraBackground;
