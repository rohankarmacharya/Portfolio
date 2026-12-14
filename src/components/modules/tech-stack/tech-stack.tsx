"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

import Section from "@/components/shared/layout/section";
import { techStack, stats } from "@/content/portfolio-data";
import { fadeUp, scaleIn, stagger, revealOnScroll } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/classnames";
import type { TechItem, TechTierKey } from "@/types/content";

type AnimatedCounterProps = { value: number; suffix?: string };

const AnimatedCounter = ({ value, suffix = "" }: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {reduceMotion ? value : display}
      {suffix}
    </span>
  );
};

// Daily drivers sit on an accent-tinted surface at a larger size, applied AI uses the second accent
// at the same size, and the familiar tier keeps the plain glass chip with muted text, so the three
// tiers read apart in both themes.
const CHIP_STYLES: Record<TechTierKey, { chip: string; icon: string; name: string }> = {
  daily: {
    chip: "border border-accent/30 bg-accent-soft px-5 py-3 hover:border-accent/60",
    icon: "h-5 w-5 text-accent",
    name: "text-base text-fg",
  },
  ai: {
    chip: "border border-accent-2/30 bg-accent-2/10 px-5 py-3 hover:border-accent-2/60",
    icon: "h-5 w-5 text-accent-2",
    name: "text-base text-fg",
  },
  familiar: {
    chip: "glass-panel px-4 py-2.5 hover:border-accent/50",
    icon: "h-4 w-4 text-fg-muted group-hover:text-accent",
    name: "text-sm text-fg-muted",
  },
};

type ChipProps = TechItem & { tier: TechTierKey };

const Chip = ({ name, icon: Icon, tier }: ChipProps) => {
  const styles = CHIP_STYLES[tier];
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, scale: 1.04 }}
      className={cn(
        "group flex cursor-default items-center gap-2.5 rounded-xl transition-colors duration-300",
        styles.chip,
      )}
    >
      {Icon ? (
        <Icon aria-hidden="true" className={cn("shrink-0 transition-colors duration-300", styles.icon)} />
      ) : (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-accent/15 font-mono text-[9px] font-bold text-accent">
          {name.slice(0, 1)}
        </span>
      )}
      <span className={cn("font-medium", styles.name)}>{name}</span>
    </motion.div>
  );
};

const TechStack = () => {
  return (
    <Section id="stack" tone="soft">
      <motion.p
        {...revealOnScroll}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        The toolbox
      </motion.p>

      <motion.h2
        {...revealOnScroll}
        variants={fadeUp}
        className="text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        Tech stack
      </motion.h2>

      {/* Stats strip */}
      <motion.div
        {...revealOnScroll}
        variants={stagger(0.1)}
        className="mx-auto mt-14 mb-20 grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp} className="glass-panel rounded-2xl p-6 text-center">
            <div className="text-3xl font-semibold text-accent sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-xs leading-snug text-fg-muted">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Tiers */}
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        {techStack.map((tier) => (
          <motion.div key={tier.key} {...revealOnScroll} variants={stagger(0.06)}>
            <motion.h3
              variants={fadeUp}
              className="mb-4 font-mono text-sm tracking-[0.15em] text-fg-muted uppercase"
            >
              {tier.label}
            </motion.h3>
            <motion.div variants={stagger(0.05)} className="flex flex-wrap gap-3">
              {[...tier.items]
                .sort((a, b) => b.name.localeCompare(a.name))
                .map((item) => (
                  <Chip key={item.name} {...item} tier={tier.key} />
                ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default TechStack;
