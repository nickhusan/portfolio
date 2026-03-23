"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { GradientOrbs } from "@/components/home/GradientOrbs";

function TypingText({ text }: { text: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(prefersReducedMotion ? text : "");

  useEffect(() => {
    if (prefersReducedMotion) return;
    let i = 0;
    setDisplayed("");
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, [text, prefersReducedMotion]);

  return <span>{displayed}</span>;
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = { opacity: 1, y: 0 };

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 overflow-hidden">
      <GradientOrbs />

      <div className="relative max-w-4xl mx-auto w-full">
        <motion.div
          initial={prefersReducedMotion ? noMotion : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-sm text-accent mb-6"
        >
          $ <TypingText text="whoami" />
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? noMotion : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-none gradient-text"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? noMotion : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xl md:text-2xl text-text-tertiary mb-12 max-w-2xl leading-relaxed"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? noMotion : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-gradient-to-r from-accent to-cyan-400 text-white text-sm font-medium rounded-lg hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-accent/20"
          >
            GitHub
          </Link>
          <a
            href={siteConfig.cv}
            className="px-5 py-2.5 border border-card-border text-text-secondary text-sm font-medium rounded-lg hover:border-border hover:text-text-primary hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Download CV
          </a>
          <Link
            href="/terminal"
            className="px-5 py-2.5 border border-card-border text-text-secondary text-sm font-mono rounded-lg hover:border-accent/50 hover:text-accent hover:scale-105 active:scale-95 transition-all duration-200"
          >
            $ explore
          </Link>
        </motion.div>

        {!prefersReducedMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-1 text-text-muted text-xs">
              <span>scroll</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                ↓
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
