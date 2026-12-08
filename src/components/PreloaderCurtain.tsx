"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROFILE_DATA } from "@/data/profile";

export function PreloaderCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    // Cek apakah sudah pernah diputar pada sesi tab ini agar tidak mengganggu saat pindah halaman /admin -> /
    try {
      if (sessionStorage.getItem("portfolio-intro-played") === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Abaikan jika mode privat memblokir sessionStorage
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 16) + 9;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        try {
          sessionStorage.setItem("portfolio-intro-played", "1");
        } catch {}
        window.setTimeout(() => setVisible(false), 360);
      } else {
        setProgress(current);
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="editorial-preloader"
          initial={{ y: "0%" }}
          exit={{
            y: "-102%",
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] as const },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#05070F] px-6 py-8 text-white sm:px-12 sm:py-10"
        >
          {/* Top Meta */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400">
            <span>PORTFOLIO EDITION // {new Date().getFullYear()}</span>
            <span>INITIALIZING EXPERIENCE</span>
          </div>

          {/* Center Kinetic Reveal */}
          <div className="my-auto flex flex-col items-center text-center">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-serif italic text-xl sm:text-3xl bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent"
            >
              Welcome to the digital archive of
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, scale: 0.94, letterSpacing: "0.18em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "-0.02em" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
              className="mt-2 text-4xl font-black uppercase sm:text-7xl"
            >
              {PROFILE_DATA.name}
            </motion.h2>

            {/* Progress Line */}
            <div className="mt-8 h-[2px] w-56 sm:w-80 overflow-hidden rounded-full bg-white/10">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.15 }}
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-violet-500"
              />
            </div>
          </div>

          {/* Bottom Giant Counter */}
          <div className="flex items-end justify-between">
            <span className="font-mono text-xs text-slate-500">
              LARAVEL • NEXT.JS • SUPABASE
            </span>
            <span className="font-mono text-5xl font-black tracking-tighter text-white/90 sm:text-7xl">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          {/* Rounded Bottom Curtain Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600 shadow-[0_6px_30px_rgba(99,102,241,0.8)]"
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
