"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Cpu,
  Github,
  GripHorizontal,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FALLBACK_PROJECTS, PROFILE_DATA } from "@/data/profile";
import { Magnetic } from "@/components/Magnetic";
import { ScrambleText } from "@/components/ScrambleText";
import { useToast } from "@/components/Toast";

const CODING_VIBES = [
  { title: "Building Full-Stack Systems", sub: "Laravel 13 • Next.js • Supabase" },
  { title: "Crafting SQL & BI Insights", sub: "PostgreSQL • MySQL • Data Viz" },
  { title: "Polishing Interactive UI/UX", sub: "Tailwind CSS • Framer Motion" },
];

export function HeroSection() {
  const stageRef = useRef<HTMLElement>(null);
  const dragBoundsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { showToast } = useToast();

  // State Holographic 3D Flip Card & Copy Email
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Live WIB Clock (UTC+7) & Draggable Widget States
  const [wibTime, setWibTime] = useState<string>("--:--:--");
  const [vibeIdx, setVibeIdx] = useState(0);
  const [widgetResetKey, setWidgetResetKey] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setWibTime(formatted.replace(/\./g, ":"));
      } catch {
        setWibTime("12:00:00");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // 3-Layer Optical Magazine 3D Mouse Depth Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.5 });

  // Dynamic Holographic Iridescent Foil Glare Coordinates (0% - 100%)
  const holoX = useMotionValue(50);
  const holoY = useMotionValue(50);
  const holoOpacity = useMotionValue(0.35);

  const holoGradient = useMotionTemplate`radial-gradient(280px circle at ${holoX}% ${holoY}%, rgba(56, 189, 248, 0.32), rgba(168, 85, 247, 0.28) 42%, rgba(52, 211, 153, 0.18) 68%, transparent 90%)`;

  const backTextX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const backTextY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const portraitTiltY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const portraitTiltX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const frontTextX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const frontTextY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const scrollBackY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const scrollFrontY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  function handleStageMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);

    if (cardRef.current) {
      const cRect = cardRef.current.getBoundingClientRect();
      const cx = Math.min(100, Math.max(0, ((e.clientX - cRect.left) / cRect.width) * 100));
      const cy = Math.min(100, Math.max(0, ((e.clientY - cRect.top) / cRect.height) * 100));
      holoX.set(cx);
      holoY.set(cy);
      holoOpacity.set(0.85);
    }
  }

  function handleStageMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    holoX.set(50);
    holoY.set(50);
    holoOpacity.set(0.35);
  }

  async function handleCopyEmail(e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopiedEmail(true);
      showToast({
        type: "success",
        title: "Email berhasil disalin!",
        description: `${PROFILE_DATA.contact.email} siap ditempel.`,
      });
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      showToast({
        type: "error",
        title: "Gagal menyalin otomatis",
        description: PROFILE_DATA.contact.email,
      });
    }
  }

  const currentVibe = CODING_VIBES[vibeIdx % CODING_VIBES.length];
  const previewThumbs = FALLBACK_PROJECTS.slice(0, 3);

  return (
    <section
      ref={stageRef}
      id="beranda"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Ambient Editorial Spotlight Cones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        <div className="absolute top-6 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600/20 via-indigo-500/15 to-transparent blur-3xl dark:from-blue-600/25 dark:via-violet-600/20 dark:to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* TOP MAGAZINE MASTHEAD META BAR */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-3.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400"
        >
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-600 dark:bg-violet-400" />
            ISSUE NO. 01 // HOLOGRAPHIC EDITION
          </span>

          <span className="hidden sm:inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <ScrambleText text={PROFILE_DATA.availabilityBadge} />
          </span>

          <div className="flex items-center gap-3">
            {hasDragged ? (
              <button
                type="button"
                onClick={() => {
                  setWidgetResetKey((k) => k + 1);
                  setHasDragged(false);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold text-blue-600 dark:text-sky-300 transition-colors hover:bg-blue-500/20"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                <span>RESET WIDGET</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1 text-blue-600 dark:text-violet-400 hover:underline"
              >
                <RefreshCw className="h-3 w-3" />
                <span>{isFlipped ? "SHOW PHOTO" : "FLIP ID PASS"}</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* ====================================================================
            CENTER-STAGE 3D MAGAZINE COVER ARENA + HOLOGRAPHIC FLIP CARD
           ==================================================================== */}
        <div
          ref={dragBoundsRef}
          className="relative mt-6 sm:mt-10 flex flex-col items-center justify-center py-4 sm:py-8 lg:min-h-[610px]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-1 hidden lg:block font-mono text-xs text-slate-400/60"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-1 hidden lg:block font-mono text-xs text-slate-400/60"
          >
            +
          </span>

          {/* LAYER 0 (BACK): GIANT MAGAZINE MASTHEAD TYPOGRAPHY BEHIND PORTRAIT */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : { x: backTextX, y: scrollBackY, translateY: backTextY }
            }
            className="pointer-events-none absolute inset-x-0 top-3 sm:top-6 lg:top-10 z-0 flex flex-col items-center justify-center select-none text-center"
          >
            <span className="text-[17vw] sm:text-[13.5vw] lg:text-[9.6rem] font-black uppercase leading-[0.84] tracking-[-0.04em] text-slate-900/[0.92] dark:text-white/[0.94]">
              IBNU SAID
            </span>
            <span className="mt-1 text-[11vw] sm:text-[9vw] lg:text-[6.4rem] font-black uppercase leading-[0.88] tracking-[-0.03em] text-outline-hero opacity-80">
              CREATIVE DEV
            </span>
          </motion.div>

          {/* LAYER 10 (MIDDLE): HOLOGRAPHIC 3D 180° FLIP CARD */}
          <motion.div
            ref={cardRef}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] as const }}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: portraitX,
                    y: portraitY,
                    rotateX: portraitTiltX,
                    rotateY: portraitTiltY,
                    transformPerspective: 1200,
                    transformStyle: "preserve-3d",
                  }
            }
            data-cursor-label="FLIP ↻"
            className="relative z-10 mt-12 sm:mt-16 lg:mt-14"
          >
            {/* Rotating Circular Editorial Stamp Ring Behind Head */}
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 26, repeat: Infinity, ease: "linear" }
              }
              className="pointer-events-none absolute -top-8 -right-8 sm:-top-10 sm:-right-12 -z-10 h-28 w-28 sm:h-36 sm:w-36 text-blue-600/75 dark:text-violet-400/80"
            >
              <svg viewBox="0 0 140 140" className="h-full w-full fill-current">
                <defs>
                  <path
                    id="editorialSealPath"
                    d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
                  />
                </defs>
                <text className="font-mono text-[9.4px] font-bold uppercase tracking-[0.23em]">
                  <textPath href="#editorialSealPath" startOffset="0%">
                    FULL-STACK ENGINEER • DATA &amp; BI •
                  </textPath>
                </text>
              </svg>
            </motion.div>

            {/* 3D Flip Inner Wrapper (rotates 0deg <-> 180deg) */}
            <motion.div
              onClick={() => setIsFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              aria-label={
                isFlipped
                  ? "Balik kembali ke foto sampul"
                  : "Klik untuk membalik kartu melihat Developer Pass"
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{
                type: "spring",
                stiffness: 210,
                damping: 22,
                duration: prefersReducedMotion ? 0 : undefined,
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative h-[360px] w-[272px] sm:h-[430px] sm:w-[328px] lg:h-[460px] lg:w-[350px] cursor-pointer focus:outline-none"
            >
              {/* ================= SISI DEPAN: PORTRAIT SAMPUL + HOLOFOIL ================= */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
                className="absolute inset-0 overflow-hidden rounded-t-[10rem] rounded-b-[2.2rem] border-2 border-white/85 dark:border-white/25 bg-slate-200 dark:bg-[#0D1222] p-2 shadow-[0_28px_80px_-15px_rgba(30,41,59,0.38)] dark:shadow-[0_30px_90px_-15px_rgba(79,70,229,0.45)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-t-[9.4rem] rounded-b-[1.7rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROFILE_DATA.avatarUrl}
                    alt={`Sampul Portofolio ${PROFILE_DATA.name}`}
                    className="h-full w-full object-cover object-[50%_46%] transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Iridescent Holographic Foil Reflection Overlay */}
                  <motion.div
                    aria-hidden="true"
                    style={{
                      background: holoGradient,
                      opacity: holoOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
                  />

                  {/* Floating Tap-to-Flip Pill Badge */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-950/65 px-3 py-1 font-mono text-[9.5px] font-bold uppercase tracking-widest text-white shadow-md backdrop-blur-md transition-transform group-hover:scale-105">
                      <RefreshCw className="h-2.5 w-2.5 text-sky-300 transition-transform duration-500 group-hover:rotate-180" />
                      <span>TAP TO FLIP PASS</span>
                    </span>
                  </div>

                  {/* Magazine Bottom Vignette */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060811]/95 via-[#060811]/45 to-transparent" />
                </div>
              </div>

              {/* ================= SISI BELAKANG: HOLOGRAPHIC DEVELOPER PASS ================= */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 overflow-hidden rounded-[2.2rem] border-2 border-indigo-400/50 dark:border-violet-400/45 bg-gradient-to-br from-[#0A0F1E] via-[#0F172A] to-[#17112E] p-5 sm:p-6 text-white shadow-[0_30px_90px_-15px_rgba(99,102,241,0.55)]"
              >
                {/* Dynamic Prismatic Holographic Foil Glare on Back Face */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    background: holoGradient,
                    opacity: 0.75,
                  }}
                  className="pointer-events-none absolute inset-0 mix-blend-color-dodge"
                />

                {/* Diagonal Hologram Grid Lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,#fff_0px,#fff_1px,transparent_1px,transparent_10px)]"
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  {/* Top Pass Header */}
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
                        <Cpu className="h-3.5 w-3.5 text-violet-400" />
                        DEV ACCESS PASS
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-emerald-300">
                        <ShieldCheck className="h-3 w-3" />
                        VERIFIED
                      </span>
                    </div>

                    {/* Mini Identity Row */}
                    <div className="mt-3.5 flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-white/25">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={PROFILE_DATA.avatarUrl}
                          alt={PROFILE_DATA.name}
                          className="h-full w-full object-cover object-[50%_42%]"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-base sm:text-lg font-black tracking-tight text-white">
                          {PROFILE_DATA.name}
                        </h3>
                        <p className="truncate font-mono text-[10.5px] text-indigo-200/90">
                          ID #241011700906 • Information Systems
                        </p>
                      </div>
                    </div>

                    {/* Developer Specs Grid */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {[
                        { k: "CORE STACK", v: "Laravel & Next.js" },
                        { k: "DATABASE", v: "Supabase & MySQL" },
                        { k: "SHIPPED", v: "6+ Real Web Apps" },
                        { k: "SPECIALTY", v: "Full-Stack & BI" },
                      ].map((spec) => (
                        <div
                          key={spec.k}
                          className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2 backdrop-blur-md"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                            {spec.k}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] sm:text-xs font-bold text-white">
                            {spec.v}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Interactive Actions (Copy Email + Flip Notice) */}
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-3.5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-[1.02] active:scale-[0.99]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-200" />
                          <span>Email Disalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span className="truncate">Copy {PROFILE_DATA.contact.email}</span>
                        </>
                      )}
                    </button>

                    {/* Holographic Barcode Footer */}
                    <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
                      <svg
                        aria-hidden="true"
                        width="108"
                        height="18"
                        viewBox="0 0 108 18"
                        className="fill-white/70"
                      >
                        {[0, 5, 9, 15, 20, 24, 31, 36, 42, 46, 52, 58, 63, 69, 74, 80, 85, 91, 96, 102].map(
                          (x, i) => (
                            <rect
                              key={x}
                              x={x}
                              y="1"
                              width={i % 3 === 0 ? "3" : "1.5"}
                              height="16"
                              rx="0.5"
                            />
                          )
                        )}
                      </svg>
                      <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold text-sky-300">
                        <RefreshCw className="h-2.5 w-2.5" />
                        FLIP BACK
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* LAYER 20 (FOREGROUND): OVERLAPPING EDITORIAL HEADLINE (Fades softly when card is flipped so Back Pass buttons stay 100% readable & clickable!) */}
          <motion.div
            animate={{
              opacity: isFlipped ? 0.15 : 1,
              y: isFlipped ? 18 : 0,
            }}
            transition={{ duration: 0.3 }}
            style={
              prefersReducedMotion
                ? undefined
                : { x: frontTextX, translateY: frontTextY }
            }
            className="pointer-events-none relative z-20 -mt-14 sm:-mt-16 text-center select-none"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: scrollFrontY }}
              className="inline-flex flex-col items-center"
            >
              <span className="rounded-full border border-white/25 bg-slate-950/75 px-4 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-sky-300 shadow-lg backdrop-blur-md">
                FULL-STACK WEB &amp; BUSINESS INTELLIGENCE
              </span>

              <h1 className="mt-2 text-2xl sm:text-4xl lg:text-[2.95rem] font-extrabold tracking-tight text-slate-900 dark:text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.35)]">
                Crafting{" "}
                <span className="font-serif italic font-normal bg-gradient-to-r from-blue-600 via-indigo-400 to-violet-500 dark:from-sky-300 dark:via-indigo-300 dark:to-violet-400 bg-clip-text text-transparent px-1">
                  digital systems
                </span>{" "}
                that matter.
              </h1>
            </motion.div>
          </motion.div>

          {/* ==================================================================
              LAYER 30: 3 DRAGGABLE FLOATING GLASSMORPHIC WIDGETS
             ================================================================== */}
          <div
            key={widgetResetKey}
            className="mt-8 grid w-full gap-3.5 sm:grid-cols-3 lg:mt-0 lg:block"
          >
            {/* WIDGET 1 (TOP-LEFT): LIVE WIB LOCAL CLOCK & LOCATION */}
            <motion.div
              drag={!prefersReducedMotion}
              dragConstraints={dragBoundsRef}
              dragElastic={0.18}
              dragMomentum={false}
              onDragStart={() => setHasDragged(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileDrag={{ scale: 1.07, rotate: -2, zIndex: 50 }}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              data-cursor-label="DRAG"
              className="z-30 cursor-grab active:cursor-grabbing rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/85 dark:bg-[#0D1222]/85 p-4 shadow-xl backdrop-blur-2xl lg:absolute lg:top-20 lg:left-2 lg:w-60"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                  <Clock className="h-3 w-3" />
                  LOCAL TIME (WIB)
                </span>
                <GripHorizontal className="h-3.5 w-3.5 opacity-60" />
              </div>

              <p className="mt-2 font-mono text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                {wibTime}
              </p>

              <div className="mt-2 flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Indonesia • Ready to Collaborate</span>
              </div>
            </motion.div>

            {/* WIDGET 2 (BOTTOM-LEFT): LIVE CODING VIBE & ANIMATED EQUALIZER */}
            <motion.div
              drag={!prefersReducedMotion}
              dragConstraints={dragBoundsRef}
              dragElastic={0.18}
              dragMomentum={false}
              onDragStart={() => setHasDragged(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileDrag={{ scale: 1.07, rotate: 2, zIndex: 50 }}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              data-cursor-label="DRAG"
              className="z-30 cursor-grab active:cursor-grabbing rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/85 dark:bg-[#0D1222]/85 p-4 shadow-xl backdrop-blur-2xl lg:absolute lg:bottom-16 lg:left-6 lg:w-64"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-3.5 items-end gap-[2.5px]">
                    {[0.5, 1, 0.65, 0.9].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={
                          prefersReducedMotion
                            ? { height: `${h * 100}%` }
                            : { height: ["30%", "100%", "45%", "90%", "30%"] }
                        }
                        transition={
                          prefersReducedMotion
                            ? undefined
                            : {
                                duration: 1.1 + i * 0.18,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }
                        }
                        className="w-[3px] rounded-full bg-gradient-to-t from-blue-600 to-violet-400"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-violet-600 dark:text-violet-300">
                    CURRENT FOCUS
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setVibeIdx((prev) => prev + 1)}
                  title="Ganti status fokus"
                  className="rounded-full bg-slate-100 dark:bg-white/10 px-2 py-0.5 font-mono text-[9.5px] font-bold text-slate-600 dark:text-slate-300 hover:bg-blue-600 hover:text-white dark:hover:bg-violet-600"
                >
                  NEXT ↻
                </button>
              </div>

              <p className="mt-2.5 text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {currentVibe.title}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {currentVibe.sub}
              </p>
            </motion.div>

            {/* WIDGET 3 (RIGHT): QUICK STACK & REAL LARAGON BUILDS PREVIEW */}
            <motion.div
              drag={!prefersReducedMotion}
              dragConstraints={dragBoundsRef}
              dragElastic={0.18}
              dragMomentum={false}
              onDragStart={() => setHasDragged(true)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileDrag={{ scale: 1.07, rotate: 2, zIndex: 50 }}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              data-cursor-label="DRAG"
              className="z-30 cursor-grab active:cursor-grabbing rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/85 dark:bg-[#0D1222]/85 p-4 shadow-xl backdrop-blur-2xl lg:absolute lg:top-36 lg:right-2 lg:w-64"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
                  <Layers className="h-3 w-3" />
                  SHIPPED ARCHIVE
                </span>
                <GripHorizontal className="h-3.5 w-3.5 opacity-60" />
              </div>

              <div className="mt-2.5 flex items-center justify-between">
                <div className="flex -space-x-2.5">
                  {previewThumbs.map((proj) => (
                    <div
                      key={proj.id}
                      className="h-9 w-9 overflow-hidden rounded-full border-2 border-white dark:border-[#0D1222] bg-slate-200 dark:bg-slate-800"
                    >
                      {proj.image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={proj.image_url}
                          alt={proj.title}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                  ))}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white dark:border-[#0D1222] bg-gradient-to-br from-blue-600 to-violet-600 font-mono text-[10px] font-bold text-white">
                    +3
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-lg font-black leading-none text-slate-900 dark:text-white">
                    6+ Apps
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    Real Builds
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {["Laravel", "Next.js", "Supabase", "SQL"].map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* EDITORIAL SUB-CAPTION + MAGNETIC CTA BAR */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mx-auto mt-6 max-w-4xl text-center"
        >
          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {PROFILE_DATA.heroBio}
          </p>

          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 p-2 shadow-xl backdrop-blur-2xl">
            <Magnetic strength={0.22}>
              <a
                href="#portofolio"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-indigo-600/30 transition-all hover:shadow-indigo-600/50"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Jelajahi Karya</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.22}>
              <a
                href="#kontak"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/[0.05] px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white transition-colors hover:border-blue-500/50 dark:hover:border-violet-400/50"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <span
              aria-hidden="true"
              className="mx-1 hidden h-6 w-[1px] bg-slate-200 dark:bg-white/10 sm:inline-block"
            />

            <div className="flex items-center gap-1.5 pr-1">
              {[
                { label: "GitHub", href: PROFILE_DATA.contact.github, icon: Github },
                { label: "LinkedIn", href: PROFILE_DATA.contact.linkedin, icon: Linkedin },
                { label: "Instagram", href: PROFILE_DATA.contact.instagram, icon: Instagram },
                { label: "Email", href: `mailto:${PROFILE_DATA.contact.email}`, icon: Mail },
              ].map((soc) => {
                const Icon = soc.icon;
                return (
                  <Magnetic key={soc.label} strength={0.35}>
                    <a
                      href={soc.href}
                      target={soc.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={soc.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      aria-label={soc.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
