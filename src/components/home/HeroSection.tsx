"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const noMotion = { opacity: 1, y: 0 };

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={prefersReducedMotion ? noMotion : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-sm text-blue-500 mb-6"
        >
          $ whoami
        </motion.div>

        <motion.h1
          initial={prefersReducedMotion ? noMotion : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-6 leading-none"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? noMotion : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xl md:text-2xl text-white/40 mb-12 max-w-2xl leading-relaxed"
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
            className="px-5 py-2.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-white/90 transition-colors"
          >
            GitHub
          </Link>
          <a
            href={siteConfig.cv}
            className="px-5 py-2.5 border border-white/15 text-white/80 text-sm font-medium rounded-lg hover:border-white/30 hover:text-white transition-colors"
          >
            Download CV
          </a>
          <Link
            href="/terminal"
            className="px-5 py-2.5 border border-white/15 text-white/80 text-sm font-mono rounded-lg hover:border-blue-500/50 hover:text-blue-400 transition-colors"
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
            <div className="flex flex-col items-center gap-1 text-white/20 text-xs">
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
