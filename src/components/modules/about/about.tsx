import { motion } from "motion/react";
import Image from "next/image";
import React from "react";

import { assets } from "@/assets/assets";
import Section from "@/components/shared/layout/section";
import { philosophyPrinciples } from "@/content/portfolio-data";
import { fadeUp, scaleIn, stagger, revealOnScroll } from "@/lib/motion/variants";

const About = () => {
  return (
    <Section id="about">
      <motion.p
        {...revealOnScroll}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        About &amp; Philosophy
      </motion.p>

      <motion.h2
        {...revealOnScroll}
        variants={fadeUp}
        className="text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        How I think about backends
      </motion.h2>

      <motion.div
        {...revealOnScroll}
        variants={stagger(0.15)}
        className="mt-16 mb-20 flex w-full flex-col items-center gap-16 lg:flex-row lg:gap-20"
      >
        {/* Left Image */}
        <motion.div variants={scaleIn} className="relative shrink-0">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-accent/15 blur-2xl" />
          <div className="glass-panel w-60 overflow-hidden rounded-3xl p-1.5 sm:w-72">
            <div className="overflow-hidden rounded-[1.3rem]">
              <Image src={assets.user_image} alt="Rohan Karmacharya" className="w-full" />
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div variants={stagger(0.12)} className="flex flex-1 flex-col gap-8">
          <motion.p
            variants={fadeUp}
            className="max-w-xl border-l-2 border-accent pl-5 text-2xl leading-snug font-medium text-fg sm:text-[28px]"
          >
            Every system I build should survive an audit, not just a demo.
          </motion.p>

          <motion.div
            variants={stagger(0.08)}
            className="flex max-w-2xl flex-col gap-3 text-lg leading-relaxed text-fg-muted"
          >
            <motion.p variants={fadeUp}>
              From authentication and permissions to APIs, background workers, database design and AI
              integrations, I build the infrastructure that keeps products fast, secure and dependable in
              production.
            </motion.p>
            <motion.p variants={fadeUp}>
              Over the past few years I&apos;ve built enterprise applications and backend services designed to
              work today and still make sense years from now.
            </motion.p>
            <motion.p variants={fadeUp}>
              Now I&apos;m bringing the same care to applied AI. I build assistants, RAG pipelines, AI agents
              and MCP integrations that connect language models to real tools and hold up in production.
            </motion.p>
          </motion.div>

          <motion.ul variants={stagger(0.08)} className="flex max-w-xl flex-col gap-3">
            {[
              "Based in Lalitpur, Nepal",
              "Backend-first, frontend-fluent",
              "Currently focused on LLMs, RAG, AI agents & MCP",
            ].map((fact) => (
              <motion.li
                key={fact}
                variants={fadeUp}
                className="flex items-center gap-3 text-sm text-fg-muted"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                {fact}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>

      {/* Philosophy cards */}
      <motion.ul
        {...revealOnScroll}
        variants={stagger(0.1)}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {philosophyPrinciples.map(({ title, description }, index) => (
          <motion.li
            variants={fadeUp}
            whileHover={{ y: -4 }}
            key={index}
            className="group glass-panel cursor-default rounded-2xl p-7 transition-colors duration-300 hover:border-accent/50"
          >
            <span className="font-mono text-xs text-accent-2">{String(index).padStart(2, "0")}</span>
            <h3 className="mt-3 mb-2 font-semibold transition-colors duration-300 group-hover:text-accent">
              {title}
            </h3>
            <p className="text-sm leading-relaxed text-fg-muted">{description}</p>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
};

export default About;
