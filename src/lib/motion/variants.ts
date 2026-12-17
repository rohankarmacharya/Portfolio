import type { Transition, Variants } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", y: 16 },
  show: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const stagger = (staggerChildren = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const viewport = { once: true, amount: 0.3 };

/**
 * Spread onto a motion element so its `hidden` to `show` variants play once, when it first
 * scrolls into view: `<motion.h2 {...revealOnScroll} variants={fadeUp}>`.
 */
export const revealOnScroll = { initial: "hidden", whileInView: "show", viewport } as const;

/**
 * Transition for an endless loop that runs only while `isRunning`. Pair it with keyframes in
 * `animate` while running and a resting value otherwise: the zero-length transition snaps to the
 * resting value and ends the loop, so a loop that is off screen costs nothing.
 */
export function loopWhile(isRunning: boolean, transition: Transition): Transition {
  return isRunning ? { ...transition, repeat: Infinity } : { duration: 0 };
}

// Used by the architecture node-graph to draw SVG paths on reveal.
export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.4, ease: EASE } },
};
