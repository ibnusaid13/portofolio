"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Pita transisi tipografi raksasa yang bergerak berlawanan arah secara real-time mengikuti scroll pengguna
 * (Scroll-Scrubbed Kinetic Parallax Portal).
 */
export function ScrollPortalBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["6%", "-22%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-22%", "6%"]);
  const rotateSubtle = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative my-6 overflow-hidden py-10 sm:py-16 select-none"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { rotate: rotateSubtle }}
        className="space-y-3"
      >
        {/* Row 1: Slides Left on Scroll */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: xLeft }}
          className="flex w-max items-center gap-6 whitespace-nowrap"
        >
          {[1, 2, 3].map((i) => (
            <div key={`p1-${i}`} className="flex items-center gap-6">
              <span className="text-4xl font-black uppercase tracking-tight text-slate-900 dark:text-white sm:text-7xl">
                PORTOFOLIO VAULT
              </span>
              <span className="font-serif italic text-3xl sm:text-6xl bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                curated archive
              </span>
              <span className="text-2xl sm:text-4xl text-blue-600 dark:text-violet-400">
                ✦
              </span>
            </div>
          ))}
        </motion.div>

        {/* Row 2: Outlined Display Text Slides Right on Scroll */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: xRight }}
          className="flex w-max items-center gap-6 whitespace-nowrap"
        >
          {[1, 2, 3].map((i) => (
            <div key={`p2-${i}`} className="flex items-center gap-6">
              <span className="text-4xl font-black uppercase tracking-tight text-outline-hero sm:text-7xl">
                FULL-STACK SYSTEMS
              </span>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-sky-300">
                LARAVEL • NEXT.JS • SUPABASE
              </span>
              <span className="text-4xl font-black uppercase tracking-tight text-outline-hero sm:text-7xl">
                REAL BUILDS
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
