"use client";

import { motion, useReducedMotion } from "motion/react";
import React, { useRef } from "react";

import Section from "@/components/shared/layout/section";
import { personalityItems } from "@/content/portfolio-data";
import useIsOnScreen from "@/hooks/use-is-on-screen";
import { fadeUp, stagger, revealOnScroll, loopWhile } from "@/lib/motion/variants";

type MotifProps = {
  /** False when reduced motion is on or the strip is off screen: the motif rests instead of looping. */
  isLooping: boolean;
};

const Waveform = ({ isLooping }: MotifProps) => {
  const bars = [10, 22, 16, 28, 12, 20, 8];
  return (
    <div className="flex h-14 items-end gap-1.5">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-2 rounded-full bg-accent"
          initial={{ height: h }}
          animate={isLooping ? { height: [h, h + 16, h] } : { height: h }}
          transition={loopWhile(isLooping, {
            duration: 1.4,
            repeatType: "mirror",
            delay: i * 0.12,
            ease: "easeInOut",
          })}
        />
      ))}
    </div>
  );
};

const Aperture = ({ isLooping }: MotifProps) => {
  return (
    <motion.svg
      viewBox="0 0 56 56"
      className="h-14 w-14"
      animate={{ rotate: isLooping ? 360 : 0 }}
      transition={loopWhile(isLooping, { duration: 18, ease: "linear" })}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <rect
          key={angle}
          x="26"
          y="4"
          width="4"
          height="20"
          rx="2"
          fill="var(--color-accent-2)"
          opacity="0.85"
          transform={`rotate(${angle} 28 28)`}
        />
      ))}
      <circle cx="28" cy="28" r="8" fill="var(--color-bg)" stroke="var(--color-accent-2)" strokeWidth="1.5" />
    </motion.svg>
  );
};

const ScentWisp = ({ isLooping }: MotifProps) => {
  return (
    <div className="relative flex h-14 w-14 items-end justify-center">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute bottom-2 h-1.5 w-1.5 rounded-full bg-accent"
          style={{ left: `${20 + i * 14}%` }}
          initial={{ opacity: 0, y: 0 }}
          animate={isLooping ? { opacity: [0, 0.7, 0], y: -34 } : { opacity: 0.6, y: 0 }}
          transition={loopWhile(isLooping, { duration: 2.6, delay: i * 0.7, ease: "easeOut" })}
        />
      ))}
      <div className="h-9 w-6 rounded-t-sm rounded-b-lg border-2 border-accent" />
    </div>
  );
};

const MOTIFS = { music: Waveform, cinematography: Aperture, fragrance: ScentWisp };

const Personality = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isOnScreen = useIsOnScreen(ref);
  const isLooping = !reduce && isOnScreen;

  return (
    // On phones this short strip sits close under Personal projects, which shares its background,
    // so a full section gap reads as too wide there.
    <Section compact className="max-sm:pt-4">
      <motion.p
        {...revealOnScroll}
        variants={fadeUp}
        className="mb-10 text-center font-mono text-sm tracking-[0.2em] text-fg-muted uppercase"
      >
        Off the clock
      </motion.p>

      <motion.div
        ref={ref}
        {...revealOnScroll}
        variants={stagger(0.12)}
        className="mx-auto grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3"
      >
        {personalityItems.map((item) => {
          const Motif = MOTIFS[item.key];
          return (
            <motion.div
              key={item.key}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="glass-panel flex flex-col items-center gap-4 rounded-2xl p-6 text-center"
            >
              <Motif isLooping={isLooping} />
              <div>
                <h3 className="mb-1 text-sm font-semibold">{item.label}</h3>
                <p className="text-xs leading-relaxed text-fg-muted">{item.caption}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
};

export default Personality;
