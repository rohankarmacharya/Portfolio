"use client";

import { motion } from "motion/react";
import React from "react";

import Section from "@/components/shared/layout/section";
import { fadeUp, stagger, revealOnScroll } from "@/lib/motion/variants";

import ArchitectureDiagram from "./architecture-diagram";

const ArchitectureMindset = () => {
  return (
    <Section tone="soft" className="overflow-hidden">
      <motion.p
        {...revealOnScroll}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        Architecture mindset
      </motion.p>

      <motion.h2
        {...revealOnScroll}
        variants={fadeUp}
        className="text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        How a request actually travels
      </motion.h2>

      <motion.p
        {...revealOnScroll}
        variants={fadeUp}
        className="mx-auto mt-5 mb-10 max-w-xl text-center text-fg-muted sm:mb-16"
      >
        The same shape shows up across every system above: a gateway, an auth layer that actually enforces
        something, a service boundary, and a data layer that doesn&apos;t get hit more than it needs to.
      </motion.p>

      <motion.div {...revealOnScroll} variants={stagger(0.15)} className="mx-auto max-w-4xl">
        <ArchitectureDiagram variant="tall" className="mx-auto max-w-sm sm:hidden" />
        <ArchitectureDiagram variant="wide" className="hidden sm:block" />
      </motion.div>
    </Section>
  );
};

export default ArchitectureMindset;
