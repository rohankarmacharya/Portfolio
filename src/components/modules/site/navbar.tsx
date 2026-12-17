"use client";

import { motion, AnimatePresence } from "motion/react";
import React, { useEffect, useState } from "react";

import MagneticButton from "@/components/shared/motion/magnetic-button";
import { SECTIONS } from "@/content/sections";

import CommandPalette from "./command-palette";
import SiteLogo from "./site-logo";
import ThemeToggle from "./theme-toggle";

const Navbar = () => {
  const [isScroll, setIsScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("top");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const sections = SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    // A section's own intersection-crossing events go quiet while the user
    // sits inside it (especially a short one), which starves an
    // IntersectionObserver-entries approach into showing a stale neighbor.
    // Recomputing "current section" directly from geometry on every scroll
    // tick is robust regardless of how tall any given section is.
    // The winner is picked by position, not list order: the passed section lowest on the page.
    // At the very bottom the lowest section wins, since a short last section can't scroll up to
    // the line.
    const REFERENCE_LINE = 160;
    const BOTTOM_TOLERANCE = 2;

    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE;
      let current: HTMLElement | undefined;
      let currentTop = -Infinity;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if ((atBottom || top <= REFERENCE_LINE) && top > currentTop) {
          current = section;
          currentTop = top;
        }
      }
      if (current) setActive(current.id);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Resizes and late layout shifts (fonts, images) move sections without a scroll event.
    const resizeObserver = new ResizeObserver(handleScroll);
    resizeObserver.observe(document.body);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 z-50 flex w-full items-center px-5 py-4 transition-all duration-300 lg:px-8 xl:px-[8%] ${isScroll ? "border-b border-border bg-bar shadow-sm backdrop-blur-md backdrop-saturate-150" : "bg-transparent"}`}
      >
        {/* Logo */}
        <div className="flex items-center">
          <button onClick={() => scrollToSection("top")} className="cursor-pointer">
            <SiteLogo />
          </button>
        </div>

        {/* Desktop Menu: from lg, since below that the full-name logo and the menu don't fit on one row */}
        <div className="flex flex-1 justify-center">
          <ul className="hidden items-center gap-1 rounded-full border border-border bg-surface-translucent px-3 py-1.5 backdrop-blur-sm lg:flex">
            {SECTIONS.map(({ id, label }) => (
              <li key={id} className="relative">
                <button
                  onClick={() => scrollToSection(id)}
                  className={`relative z-10 cursor-pointer rounded-full px-3 py-2 text-sm transition-colors duration-300 xl:px-4 ${
                    active === id ? "text-accent-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {label}
                </button>
                {active === id && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <CommandPalette />
          <ThemeToggle />

          <MagneticButton
            onClick={() => scrollToSection("contact")}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-fg px-6 py-2.5 text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg lg:flex"
          >
            Let&apos;s talk
          </MagneticButton>

          {/* Mobile menu button */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.ul
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 flex h-screen w-72 flex-col gap-2 border-l border-border bg-surface px-8 py-20 lg:hidden"
            >
              <button
                className="absolute top-6 right-6 flex h-8 w-8 items-center justify-center rounded-full border border-border text-fg"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="m6.4 5-1.4 1.4 5.6 5.6-5.6 5.6L6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6 6.4 5Z" />
                </svg>
              </button>
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className={`w-full py-2 text-left font-mono text-lg transition-colors ${active === id ? "text-accent" : "text-fg-muted hover:text-fg"}`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
