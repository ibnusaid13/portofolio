"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Moon, Search, ShieldCheck, Sparkles, Sun } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { useTheme } from "@/components/ThemeProvider";
import { Magnetic } from "@/components/Magnetic";

const NAV_ITEMS = [
  { id: "beranda", label: "Home", href: "#beranda" },
  { id: "tentang", label: "About", href: "#tentang" },
  { id: "perjalanan", label: "Journey", href: "#perjalanan" },
  { id: "portofolio", label: "Vault", href: "#portofolio" },
  { id: "kontak", label: "Contact", href: "#kontak" },
];

/**
 * Maskot Cyber-Spirit mungil yang bertengger & melompat mulus di atas menu aktif,
 * lengkap dengan animasi melayang dan mata berkedip!
 */
function CyberSpiritMascot({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
      transition={
        reducedMotion
          ? undefined
          : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
      }
      className="flex items-center justify-center drop-shadow-[0_4px_10px_rgba(99,102,241,0.65)]"
    >
      <svg
        width="24"
        height="22"
        viewBox="0 0 28 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna Glow */}
        <line
          x1="14"
          y1="1.5"
          x2="14"
          y2="5.5"
          stroke="#818CF8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="14" cy="1.8" r="1.8" fill="#38BDF8" />
        {/* Rounded Spirit Dome Body */}
        <path
          d="M5 14C5 8.8 8.9 5.5 14 5.5C19.1 5.5 23 8.8 23 14V20.5C23 21.8 21.6 22.5 20.6 21.7L18.8 20.3C18.1 19.8 17.2 19.8 16.5 20.3L15.1 21.4C14.4 21.9 13.6 21.9 12.9 21.4L11.5 20.3C10.8 19.8 9.9 19.8 9.2 20.3L7.4 21.7C6.4 22.5 5 21.8 5 20.5V14Z"
          fill="white"
          stroke="#6366F1"
          strokeWidth="1.5"
        />
        {/* Visor Face */}
        <rect x="8" y="10.5" width="12" height="6" rx="3" fill="#0F172A" />
        {/* Blinking Cyan Eyes */}
        <motion.ellipse
          cx="11.2"
          cy="13.5"
          rx="1.25"
          ry="1.35"
          fill="#38BDF8"
          animate={reducedMotion ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 3.6, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }
          }
        />
        <motion.ellipse
          cx="16.8"
          cy="13.5"
          rx="1.25"
          ry="1.35"
          fill="#38BDF8"
          animate={reducedMotion ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 3.6, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }
          }
        />
      </svg>
    </motion.div>
  );
}

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("beranda");
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: 0.02 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto flex max-w-5xl items-center justify-between md:justify-center">
        {/* Floating Pill Dock */}
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto relative flex w-full md:w-auto items-center justify-between gap-1.5 rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0B0F1C]/85 px-2.5 py-2 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
        >
          {/* Brand Monogram Pill */}
          <Magnetic strength={0.22}>
            <a
              href="#beranda"
              onClick={() => setActiveId("beranda")}
              className="group flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1 text-sm font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-indigo-500 to-violet-600 font-mono text-xs font-bold text-white shadow-md shadow-blue-600/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                {PROFILE_DATA.initials}
              </span>
              <span className="font-bold tracking-tight">{PROFILE_DATA.shortName}</span>
            </a>
          </Magnetic>

          {/* Desktop Floating Segmented Links + Jumping Cyber-Spirit Mascot */}
          <div className="hidden md:flex items-center gap-0.5 rounded-full bg-slate-100/80 dark:bg-white/[0.04] p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="floatingNavActivePill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                          duration: prefersReducedMotion ? 0 : undefined,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-[0_4px_18px_rgba(79,70,229,0.5)]"
                      />
                      {/* Cute Blinking Cyber-Spirit Mascot Gliding Across Tabs */}
                      <motion.span
                        layoutId="floatingNavMascot"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 22,
                          duration: prefersReducedMotion ? 0 : undefined,
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[21px] left-1/2 -translate-x-1/2"
                      >
                        <CyberSpiritMascot reducedMotion={prefersReducedMotion} />
                      </motion.span>
                    </>
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls with Magnetic Pull */}
          <div className="flex items-center gap-1.5 pl-1">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              aria-label="Buka menu pintas (Ctrl+K)"
              title="Menu pintas (Ctrl+K)"
              className="flex h-9 items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.05] px-2.5 text-slate-700 dark:text-slate-200 transition-all hover:border-blue-500/50 hover:text-blue-600 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
            >
              <Search className="h-4 w-4" />
              <kbd className="hidden font-mono text-[10px] font-bold lg:inline">Ctrl K</kbd>
            </button>

            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Ganti tema Dark atau Light Mode"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 transition-all hover:border-blue-500/50 hover:text-blue-600 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
              >
                {mounted ? (
                  theme === "dark" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )
                ) : (
                  <span className="h-4 w-4" />
                )}
              </button>
            </Magnetic>

            <Magnetic strength={0.3}>
              <Link
                href="/admin"
                title="Panel Admin Supabase"
                aria-label="Panel Admin"
                className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 transition-all hover:border-blue-500/50 hover:text-blue-600 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
              >
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </Magnetic>

            <Magnetic strength={0.25}>
              <a
                href="#kontak"
                className="hidden sm:inline-flex items-center gap-1 rounded-full bg-slate-900 dark:bg-white px-4 py-2 text-xs font-bold tracking-wide text-white dark:text-slate-950 shadow-sm transition-transform duration-200 hover:scale-[1.03]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            {/* Animated Hamburger Button (Mobile) */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.06] text-slate-800 dark:text-slate-100 md:hidden"
            >
              <div className="flex w-4 flex-col items-center justify-center gap-[4px]">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="block h-[1.8px] w-4 rounded-full bg-current"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className="block h-[1.8px] w-4 rounded-full bg-current"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  className="block h-[1.8px] w-4 rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Floating Dropdown Capsule */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
            className="pointer-events-auto mx-auto mt-2.5 max-w-md overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#0B0F1C]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? <Sparkles className="h-3.5 w-3.5" /> : null}
                  </a>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200/70 dark:border-white/10 pt-2.5">
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-violet-400" />
                  <span>Admin Panel</span>
                </Link>
                <a
                  href="#kontak"
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-slate-900 dark:bg-white px-3 py-2 text-xs font-bold text-white dark:text-slate-950"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
