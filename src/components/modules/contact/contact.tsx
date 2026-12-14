"use client";

import { motion } from "motion/react";
import Image from "next/image";
import React from "react";
import type { FormEvent } from "react";

import { assets } from "@/assets/assets";
import AuroraBackground from "@/components/shared/aurora-background";
import Section from "@/components/shared/layout/section";
import MagneticButton from "@/components/shared/motion/magnetic-button";
import { fadeUp, revealOnScroll } from "@/lib/motion/variants";

const Contact = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <Section id="contact" className="relative overflow-hidden">
      <AuroraBackground className="opacity-70" />

      <motion.div className="mx-auto max-w-3xl" {...revealOnScroll}>
        <motion.p
          variants={fadeUp}
          className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
        >
          Get in touch
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mb-4 text-center text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          Let&apos;s build something reliable
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mb-12 max-w-xl text-center text-fg-muted">
          Have a backend, API, or AI feature you need designed or untangled? Fill out the form below and
          I&apos;ll get back to you as soon as possible.
        </motion.p>

        <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-6 shadow-xl shadow-fg/5 md:p-9">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-fg-muted">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm transition outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-fg-muted">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm transition outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="subject" className="text-sm font-medium text-fg-muted">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Let's build something great"
                className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm transition outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="message" className="text-sm font-medium text-fg-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell me a bit about what you have in mind..."
                className="w-full resize-none rounded-xl border border-border bg-bg px-4 py-3 text-sm transition outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="mt-1 flex flex-col justify-between gap-3 sm:flex-row sm:items-center md:col-span-2">
              <p className="text-xs text-fg-muted">I typically respond within 24–48 hours.</p>
              <MagneticButton
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-7 py-3 text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
              >
                Send message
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
            </div>
          </form>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-16 flex flex-col items-center justify-center gap-3 text-sm"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&to=rohankarmacharya.biz@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-fg-muted transition-colors duration-300 hover:text-accent"
          >
            <Image src={assets.mail_icon} alt="" className="w-5 dark:invert" />
            rohankarmacharya.biz@gmail.com
          </a>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default Contact;
