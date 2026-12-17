"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import { assets } from "@/assets/assets";
import AuroraBackground from "@/components/shared/aurora-background";
import MagneticButton from "@/components/shared/motion/magnetic-button";
import { heroLines, heroFloatingTags } from "@/content/portfolio-data";
import { SITE } from "@/content/site";
import useIsOnScreen from "@/hooks/use-is-on-screen";
import { fadeUp, stagger, blurIn, EASE, loopWhile } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/classnames";

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isOnScreen = useIsOnScreen(ref);
  // The endless loops below stop once the hero scrolls out of view.
  const isLooping = !reduceMotion && isOnScreen;

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setLineIndex((i) => (i + 1) % heroLines.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div
      ref={ref}
      id="top"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden"
    >
      <AuroraBackground interactive />

      {/* Floating tech badges: decorative, hidden from screen readers. Same ring and breakpoint
          as before. Slots are placed inside a band that starts below the navbar and ends above the
          scroll cue, so the ring keeps its shape on short screens without reaching the navbar. */}
      <div className="absolute inset-0 -z-10 hidden md:block" aria-hidden="true">
        <div className="absolute inset-x-0" style={{ top: "calc(var(--nav-offset) + 1rem)", bottom: "4rem" }}>
          {heroFloatingTags.map((tag, i) => {
            const { side, x, y, delay } = tag.slot;
            return (
              <motion.span
                key={tag.name}
                className={cn(
                  "glass-panel absolute rounded-full border border-border px-3 py-1.5 font-brand text-xs text-fg shadow-sm",
                  !tag.isCore && "[@media(max-height:599px)]:hidden",
                )}
                style={{ top: `${y * 100}%`, [side]: `${x * 100}%` }}
                initial={{ opacity: 0 }}
                animate={
                  reduceMotion
                    ? { opacity: 0.8 }
                    : {
                        opacity: 0.8,
                        y: isLooping ? [0, -14, 0] : 0,
                      }
                }
                transition={
                  reduceMotion
                    ? { duration: 0.6 }
                    : {
                        opacity: { duration: 0.8, delay: 0.6 + delay },
                        y: loopWhile(isLooping, { duration: 6 + i, ease: "easeInOut", delay }),
                      }
                }
              >
                {tag.name}
              </motion.span>
            );
          })}
        </div>
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger(0.15, 0.1)}
        className="mx-auto flex w-11/12 max-w-3xl flex-col items-center gap-5 text-center"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, type: "spring", stiffness: 90, delay: 0.1 }}
          className="relative"
        >
          {/* Breathing ambient glow: a gradient that fades out, since a blur filter that scales
              every frame is slow to repaint on older phones */}
          <motion.div
            className="absolute -inset-8 rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, var(--color-accent), var(--color-accent-2) 60%, transparent)",
            }}
            initial={{ scale: 1.1, opacity: 0.5 }}
            animate={
              isLooping ? { scale: [1.1, 1.35, 1.1], opacity: [0.4, 0.7, 0.4] } : { scale: 1.1, opacity: 0.5 }
            }
            transition={loopWhile(isLooping, { duration: 3.2, ease: "easeInOut" })}
          />

          {/* Slowly rotating gradient ring */}
          <motion.div
            className="absolute -inset-1.5 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, var(--color-accent), var(--color-accent-2), transparent 60%, var(--color-accent))",
            }}
            animate={{ rotate: isLooping ? 360 : 0 }}
            transition={loopWhile(isLooping, { duration: 9, ease: "linear" })}
          />

          <div className="glass-panel relative rounded-full bg-bg p-1">
            <Image
              src={assets.profile_img}
              alt="Rohan Karmacharya"
              className="w-28 rounded-full sm:w-32"
              priority
            />
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p variants={fadeUp} className="font-mono text-sm tracking-[0.25em] text-accent uppercase">
          Hi, I&apos;m Rohan Karmacharya
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl lg:text-[84px]"
        >
          Backend
          <br />
          <span className="bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            Developer
          </span>
        </motion.h1>

        {/* Rotating descriptor */}
        <motion.div variants={fadeUp} className="flex h-8 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={lineIndex}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, filter: "blur(8px)", y: -8, transition: { duration: 0.4, ease: EASE } }}
              variants={blurIn}
              className="mx-auto max-w-xl font-mono text-sm text-fg-muted sm:text-base"
            >
              {heroLines[lineIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={fadeUp} className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <MagneticButton
            as="a"
            href="#work"
            className="flex items-center gap-2 rounded-full bg-fg px-9 py-3 font-medium text-bg shadow-lg shadow-fg/10 transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
          >
            View my work
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path
                d="M4 12h14m0 0-6-6m6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </MagneticButton>

          <MagneticButton
            as="a"
            href={SITE.resume.path}
            download={SITE.resume.fileName}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-9 py-3 font-medium transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            My résumé
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path
                d="M12 3v11m0 0 4-4m-4 4-4-4M5 19h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-fg-muted"
      >
        <span className="font-mono text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: isLooping ? [0, 8, 0] : 0 }}
          transition={loopWhile(isLooping, { duration: 1.6, ease: EASE })}
          className="flex h-8 w-5 justify-center rounded-full border border-border pt-1.5"
        >
          <span className="h-1.5 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
