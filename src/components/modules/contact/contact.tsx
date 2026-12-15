"use client";

import { motion } from "motion/react";
import Image from "next/image";
import React from "react";

import { assets } from "@/assets/assets";
import ContactForm from "@/components/modules/contact/contact-form";
import AuroraBackground from "@/components/shared/aurora-background";
import Section from "@/components/shared/layout/section";
import { contactContent } from "@/content/portfolio-data";
import { fadeUp, revealOnScroll } from "@/lib/motion/variants";

const Contact = () => {
  const { eyebrow, title, intro, email } = contactContent;

  return (
    <Section id="contact" className="relative overflow-hidden">
      <AuroraBackground className="opacity-70" />

      <motion.div className="mx-auto max-w-3xl" {...revealOnScroll}>
        <motion.p
          variants={fadeUp}
          className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
        >
          {eyebrow}
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mb-4 text-center text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          {title}
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mb-12 max-w-xl text-center text-fg-muted">
          {intro}
        </motion.p>

        <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-6 shadow-xl shadow-fg/5 md:p-9">
          <ContactForm />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-16 flex flex-col items-center justify-center gap-3 text-sm"
        >
          <a
            href={`https://mail.google.com/mail/?view=cm&to=${email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-brand text-fg-muted transition-colors duration-300 hover:text-accent"
          >
            <Image src={assets.mail_icon} alt="" className="w-5 dark:invert" />
            {email}
          </a>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default Contact;
