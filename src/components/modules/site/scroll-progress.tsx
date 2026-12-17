"use client";

import { motion, useScroll, useSpring } from "motion/react";
import React from "react";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, mass: 0.2 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-linear-to-r from-accent to-accent-2"
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;
