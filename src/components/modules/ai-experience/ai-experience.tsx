"use client";

import { motion, useReducedMotion } from "motion/react";
import React, { useRef } from "react";

import Section from "@/components/shared/layout/section";
import { aiExperience } from "@/content/portfolio-data";
import useIsOnScreen from "@/hooks/use-is-on-screen";
import { fadeUp, stagger, scaleIn, revealOnScroll } from "@/lib/motion/variants";

// One pulse runs down the rail and lights each stage as it passes, then the cycle starts again,
// standing in for guideline requests that keep moving through the same checks.
const STEP_SECONDS = 1.1;

const GuidelineFlow = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isOnScreen = useIsOnScreen(ref);
  // The pulses are unmounted off screen, so their endless loops stop.
  const isLooping = !reduce && isOnScreen;
  const { flow, flowNotes } = aiExperience;
  const cycle = flow.length * STEP_SECONDS;

  return (
    <motion.div
      ref={ref}
      {...revealOnScroll}
      variants={scaleIn}
      className="glass-panel rounded-3xl p-6 sm:p-8"
    >
      <div className="relative">
        {/* Rail between the first and last marker centers */}
        <div aria-hidden="true" className="absolute top-4 bottom-4 left-4 w-px -translate-x-1/2 bg-border">
          {isLooping && (
            <motion.span
              className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]"
              animate={{ top: ["0%", "100%"] }}
              transition={{
                duration: (flow.length - 1) * STEP_SECONDS,
                delay: STEP_SECONDS / 2,
                repeat: Infinity,
                repeatDelay: STEP_SECONDS,
                ease: "linear",
              }}
            />
          )}
        </div>

        <ol className="relative flex flex-col gap-5">
          {flow.map((step, i) => (
            <li key={step.title} className="relative flex items-center gap-4">
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg font-mono text-[11px] text-fg-muted">
                {isLooping && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-accent bg-accent-soft"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                      duration: STEP_SECONDS,
                      delay: i * STEP_SECONDS,
                      repeat: Infinity,
                      repeatDelay: cycle - STEP_SECONDS,
                      ease: "easeInOut",
                    }}
                  />
                )}
                <span className="relative">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium text-fg">{step.title}</span>
                <span className="font-mono text-xs text-fg-muted">{step.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
        {flowNotes.map((note) => (
          <span
            key={note}
            className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-fg-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              {isLooping && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-accent-2"
                  animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
                  transition={{ duration: STEP_SECONDS * 1.5, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <span className="relative h-1.5 w-1.5 rounded-full bg-accent-2" />
            </span>
            {note}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const AIExperience = () => {
  return (
    <Section>
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div {...revealOnScroll} variants={stagger(0.12)}>
          <motion.p
            variants={fadeUp}
            className="mb-2 font-mono text-sm tracking-[0.2em] text-accent uppercase"
          >
            {aiExperience.eyebrow}
          </motion.p>
          <motion.h2 variants={fadeUp} className="mb-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            {aiExperience.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mb-8 leading-relaxed text-fg-muted">
            {aiExperience.intro}
          </motion.p>

          <motion.ul variants={stagger(0.08)} className="flex flex-col gap-3">
            {aiExperience.points.map((point) => (
              <motion.li key={point.label} variants={scaleIn} className="glass-panel rounded-xl px-4 py-3">
                <span className="text-sm">
                  <span className="font-medium">{point.label}</span>
                  <span className="text-fg-muted">: {point.description}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <GuidelineFlow />
      </div>
    </Section>
  );
};

export default AIExperience;
