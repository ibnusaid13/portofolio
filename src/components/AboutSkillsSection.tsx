"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, Quote, Sparkles } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { Reveal } from "@/components/Reveal";
import { SpotlightTiltCard } from "@/components/SpotlightTiltCard";
import { ScrambleText } from "@/components/ScrambleText";
import { PolaroidDeck } from "@/components/PolaroidDeck";

export function AboutSkillsSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const beamScaleY = useSpring(timelineProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const half = Math.ceil(PROFILE_DATA.skills.length / 2);
  const firstRow = PROFILE_DATA.skills.slice(0, half);
  const secondRow = PROFILE_DATA.skills.slice(half);

  return (
    <>
      {/* SECTION 1: EDITORIAL ABOUT + INTERACTIVE POLAROID SHUFFLE DECK + BENTO METRICS */}
      <section id="tentang" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-violet-400">
                01 // ABOUT &amp; EXPERTISE
              </span>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                <ScrambleText text="THE DEVELOPER" /> &amp;{" "}
                <span className="font-serif italic font-normal bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                  craftsmanship.
                </span>
              </h2>
            </div>
          </Reveal>

          {/* Row 1 Bento: Bio + Philosophy (7 cols) & Interactive Polaroid Shuffle Deck (5 cols) */}
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Reveal delay={0.06} className="lg:col-span-7">
              <SpotlightTiltCard
                tiltMaxDeg={4}
                className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/80 dark:bg-[#0C101D]/80 p-6 sm:p-8 shadow-sm backdrop-blur-xl"
              >
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Editorial Philosophy Callout */}
                <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-blue-500/20 dark:border-violet-500/25 bg-gradient-to-r from-blue-500/[0.06] to-violet-500/[0.06] p-4">
                  <Quote className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-violet-400" />
                  <div>
                    <p className="font-serif italic text-sm sm:text-base text-slate-800 dark:text-slate-100">
                      &ldquo;Keunggulan bukan sebuah tindakan sesaat, melainkan kebiasaan dalam merancang sistem yang rapi, cepat, dan berdampak.&rdquo;
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      — Engineering Philosophy
                    </p>
                  </div>
                </div>

                {/* 3 Compact Bento Stat Blocks Integrated Inside Bio Column */}
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {PROFILE_DATA.metrics.map((metric, idx) => {
                    const isFeatured = idx === 0;
                    return (
                      <div
                        key={metric.label}
                        className={`rounded-2xl border p-4 transition-transform duration-300 hover:-translate-y-0.5 ${
                          isFeatured
                            ? "border-indigo-500/40 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-white shadow-md shadow-indigo-600/20"
                            : "border-slate-200/85 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03]"
                        }`}
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="text-xl sm:text-2xl font-black tracking-tight">
                            {metric.value}
                          </span>
                          <span
                            className={`font-mono text-[9.5px] ${
                              isFeatured
                                ? "text-indigo-100"
                                : "text-blue-600 dark:text-violet-400"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-xs font-bold ${
                            isFeatured ? "text-white" : "text-slate-800 dark:text-slate-100"
                          }`}
                        >
                          {metric.label}
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] leading-snug ${
                            isFeatured
                              ? "text-indigo-100/90"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {metric.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </SpotlightTiltCard>
            </Reveal>

            {/* Interactive Polaroid Shuffle Deck (5 cols) */}
            <Reveal delay={0.14} className="lg:col-span-5">
              <PolaroidDeck />
            </Reveal>
          </div>

          {/* Bento Full-Width Tech Stack Proficiency Marquee & Soft Skills */}
          <Reveal delay={0.2} className="mt-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/80 dark:bg-[#0C101D]/80 p-6 sm:p-8 shadow-sm backdrop-blur-xl">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600 dark:text-violet-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    TECH STACK &amp; PROFICIENCY
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    Tools, Frameworks &amp;{" "}
                    <span className="font-serif italic font-normal text-indigo-500 dark:text-violet-400">
                      capabilities
                    </span>
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Arahkan kursor untuk menjeda animasi marquee
                </p>
              </div>

              <div className="relative space-y-3.5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
                <div className="flex w-max animate-marquee gap-3.5 hover:[animation-play-state:paused] motion-reduce:hidden">
                  {[...firstRow, ...firstRow, ...firstRow].map((skill, idx) => (
                    <div
                      key={`r1-${skill.name}-${idx}`}
                      className="flex min-w-[215px] items-center justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.03] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 dark:hover:border-violet-400/60"
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {skill.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {skill.group}
                        </p>
                      </div>
                      <span className="rounded-lg bg-blue-600/10 dark:bg-violet-500/15 px-2 py-1 font-mono text-xs font-bold text-blue-600 dark:text-violet-300">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex w-max animate-marquee-reverse gap-3.5 hover:[animation-play-state:paused] motion-reduce:hidden">
                  {[...secondRow, ...secondRow, ...secondRow].map((skill, idx) => (
                    <div
                      key={`r2-${skill.name}-${idx}`}
                      className="flex min-w-[215px] items-center justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.03] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 dark:hover:border-violet-400/60"
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {skill.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {skill.group}
                        </p>
                      </div>
                      <span className="rounded-lg bg-indigo-600/10 dark:bg-sky-500/15 px-2 py-1 font-mono text-xs font-bold text-indigo-600 dark:text-sky-300">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/70 dark:border-white/10 pt-5">
                <span className="mr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Core Focus:
                </span>
                {PROFILE_DATA.softSkills.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: NUMBERED TIMELINE WITH SCROLL-DRAWN LASER BEAM */}
      <section id="perjalanan" className="relative py-16 sm:py-24">
        <div ref={timelineRef} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-violet-400">
                02 // ACADEMIC &amp; PROJECT MILESTONES
              </span>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                MY{" "}
                <span className="font-serif italic font-normal bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                  journey
                </span>{" "}
                &amp; <ScrambleText text="TIMELINE" />
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Education Timeline */}
            <Reveal delay={0.08}>
              <SpotlightTiltCard
                tiltMaxDeg={3.5}
                className="h-full rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/80 dark:bg-[#0C101D]/80 p-6 sm:p-8 backdrop-blur-xl"
              >
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-sky-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Education
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Latar belakang akademik &amp; pembelajaran
                    </p>
                  </div>
                </div>

                <div className="relative space-y-7">
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-[17px] w-[2px] bg-slate-200 dark:bg-white/10"
                  />
                  <motion.span
                    aria-hidden="true"
                    style={{
                      scaleY: prefersReducedMotion ? 1 : beamScaleY,
                    }}
                    className="absolute top-3 bottom-3 left-[17px] w-[2px] origin-top bg-gradient-to-b from-blue-500 via-sky-400 to-indigo-500 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                  />

                  {PROFILE_DATA.educationTimeline.map((edu, index) => (
                    <div key={edu.title} className="relative pl-12">
                      <span className="absolute left-0 top-0.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-600 dark:border-sky-400 bg-white dark:bg-[#0C101D] font-mono text-xs font-bold text-blue-600 dark:text-sky-400 shadow-sm">
                        {index + 1}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-100 dark:bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          {edu.period}
                        </span>
                        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-sky-300">
                          {edu.tag}
                        </span>
                      </div>

                      <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                        {edu.title}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {edu.institution}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightTiltCard>
            </Reveal>

            {/* Engineering Experience Timeline */}
            <Reveal delay={0.16}>
              <SpotlightTiltCard
                tiltMaxDeg={3.5}
                className="h-full rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/80 dark:bg-[#0C101D]/80 p-6 sm:p-8 backdrop-blur-xl"
              >
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600/10 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Development Experience
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Rekam jejak pengembangan aplikasi nyata
                    </p>
                  </div>
                </div>

                <div className="relative space-y-7">
                  <span
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-[17px] w-[2px] bg-slate-200 dark:bg-white/10"
                  />
                  <motion.span
                    aria-hidden="true"
                    style={{
                      scaleY: prefersReducedMotion ? 1 : beamScaleY,
                    }}
                    className="absolute top-3 bottom-3 left-[17px] w-[2px] origin-top bg-gradient-to-b from-violet-500 via-fuchsia-400 to-indigo-500 shadow-[0_0_12px_rgba(167,139,250,0.85)]"
                  />

                  {PROFILE_DATA.experienceTimeline.map((exp, index) => (
                    <div key={exp.title} className="relative pl-12">
                      <span className="absolute left-0 top-0.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-violet-600 dark:border-violet-400 bg-white dark:bg-[#0C101D] font-mono text-xs font-bold text-violet-600 dark:text-violet-300 shadow-sm">
                        {index + 1}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-100 dark:bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          {exp.period}
                        </span>
                        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-600 dark:text-violet-300">
                          {exp.tag}
                        </span>
                      </div>

                      <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                        {exp.title}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {exp.role}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightTiltCard>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
