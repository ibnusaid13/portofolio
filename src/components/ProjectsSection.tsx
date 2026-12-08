"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  Expand,
  ExternalLink,
  FolderKanban,
  FolderOpen,
  Github,
  Lock,
  ScanEye,
  X,
} from "lucide-react";
import {
  FALLBACK_CERTIFICATES,
  FALLBACK_PROJECTS,
  PROFILE_DATA,
  projectUsesSkill,
  resolveProjectBlueprint,
} from "@/data/profile";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { Certificate, Project } from "@/types/database";
import { Reveal } from "@/components/Reveal";
import { ScrollPortalBanner } from "@/components/ScrollPortalBanner";
import { SpotlightTiltCard } from "@/components/SpotlightTiltCard";
import { ScrambleText } from "@/components/ScrambleText";
import { OPEN_PROJECT_EVENT } from "@/components/CommandPalette";

type VaultTab = "projects" | "certificates" | "stack";

function extractCleanHost(url: string | null, fallbackTitle: string): string {
  if (url) {
    try {
      const parsed = new URL(url);
      return parsed.host;
    } catch {
      // Abaikan jika bukan URL lengkap
    }
  }
  const slug = fallbackTitle
    .split("—")[0]
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  return `${slug || "app"}.local`;
}

function VaultSkeletonGrid() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#0C101D]/75 p-4 shadow-sm"
        >
          <div className="h-7 w-full animate-pulse rounded-t-xl bg-slate-200 dark:bg-slate-800/90 mb-1" />
          <div className="aspect-[16/10] w-full animate-pulse rounded-b-xl bg-slate-200 dark:bg-slate-800/80" />
          <div className="mt-4 space-y-3 px-1">
            <div className="h-4 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800/80" />
            <div className="h-6 w-3/4 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800/80" />
            <div className="h-4 w-full animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800/80" />
            <div className="flex gap-2 pt-3">
              <div className="h-10 flex-1 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800/80" />
              <div className="h-10 flex-1 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800/80" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const [vaultTab, setVaultTab] = useState<VaultTab>("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("Semua");

  // State X-Ray Blueprint per kartu & toggle global X-Ray All
  const [xrayMap, setXrayMap] = useState<Record<string, boolean>>({});
  const [globalXray, setGlobalXray] = useState(false);
  // Skill yang sedang dipilih di tab Tech Arsenal
  const [selectedSkillName, setSelectedSkillName] = useState<string | null>(null);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeLightbox, setActiveLightbox] = useState<Certificate | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let isMounted = true;

    async function fetchVaultData() {
      setLoading(true);
      if (!isSupabaseConfigured) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        if (isMounted) {
          setProjects(FALLBACK_PROJECTS);
          setCertificates(FALLBACK_CERTIFICATES);
          setLoading(false);
        }
        return;
      }

      const [projRes, certRes] = await Promise.all([
        supabase.from("projects").select("*").order("created_at", { ascending: false }),
        supabase.from("certificates").select("*").order("created_at", { ascending: false }),
      ]);

      if (isMounted) {
        if (!projRes.error && projRes.data) {
          setProjects(projRes.data as Project[]);
        }
        if (!certRes.error && certRes.data) {
          setCertificates(certRes.data as Certificate[]);
        }
        setLoading(false);
      }
    }

    fetchVaultData();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#sertifikat") {
        setVaultTab("certificates");
      } else if (window.location.hash === "#project") {
        setVaultTab("projects");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Buka detail project dari menu pintas (Ctrl+K)
  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const detail = (e as CustomEvent<Project>).detail;
      if (detail) {
        setVaultTab("projects");
        setSelectedProject(detail);
      }
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpenProject);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpenProject);
  }, []);

  useEffect(() => {
    if (!selectedProject && !activeLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setActiveLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLightbox, selectedProject]);

  const categories = useMemo(() => {
    const set = new Set<string>(PROFILE_DATA.defaultCategories);
    for (const project of projects) {
      if (project.category) set.add(project.category);
    }
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  function toggleCardXray(id: string) {
    setXrayMap((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? globalXray),
    }));
  }

  function handleToggleGlobalXray() {
    const next = !globalXray;
    setGlobalXray(next);
    setXrayMap({});
  }

  const folderCards: {
    id: VaultTab;
    count: number;
    label: string;
    subtitle: string;
    accent: string;
    icon: typeof FolderKanban;
  }[] = [
    {
      id: "projects",
      count: projects.length || FALLBACK_PROJECTS.length,
      label: "Projects",
      subtitle: "MacOS Preview + X-Ray Blueprint",
      accent: "from-blue-600/20 to-indigo-600/10 border-blue-500/40",
      icon: FolderKanban,
    },
    {
      id: "certificates",
      count: certificates.length || FALLBACK_CERTIFICATES.length,
      label: "Certificates",
      subtitle: "Lomba, Workshop & Kredensial",
      accent: "from-violet-600/20 to-fuchsia-600/10 border-violet-500/40",
      icon: Award,
    },
    {
      id: "stack",
      count: PROFILE_DATA.skills.length,
      label: "Tech Arsenal",
      subtitle: "Bahasa, Framework & Database",
      accent: "from-sky-500/20 to-emerald-500/10 border-sky-500/40",
      icon: Cpu,
    },
  ];

  const selectedSkill =
    PROFILE_DATA.skills.find((s) => s.name === selectedSkillName) ?? null;
  const skillMatchedProjects = selectedSkill
    ? projects.filter((p) => projectUsesSkill(p, selectedSkill.keywords))
    : [];

  const selectedBlueprint = selectedProject
    ? resolveProjectBlueprint(selectedProject)
    : null;

  return (
    <section id="portofolio" className="relative py-12 sm:py-20">
      <span id="project" className="sr-only" />
      <span id="sertifikat" className="sr-only" />

      {/* Scroll-Scrubbed Kinetic Dual-Direction Portal */}
      <ScrollPortalBanner />

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-violet-400">
              03 // CURATED PORTFOLIO VAULT
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              <ScrambleText text="SELECTED" />{" "}
              <span className="font-serif italic font-normal bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                works
              </span>{" "}
              &amp; <ScrambleText text="ARCHIVE" />
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Klik tombol <span className="font-mono font-bold text-blue-600 dark:text-sky-400">X-RAY</span> pada jendela browser tiap project untuk mengintip arsitektur sistem &amp; skema tabel database di balik layarnya.
            </p>
          </div>
        </Reveal>

        {/* 3 Interactive 3D Folder Summary Cards */}
        <Reveal delay={0.08} className="mt-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {folderCards.map((folder) => {
              const Icon = folder.icon;
              const isSelected = vaultTab === folder.id;
              return (
                <SpotlightTiltCard
                  key={folder.id}
                  tiltMaxDeg={8}
                  cursorLabel="OPEN"
                  className={`rounded-3xl border transition-colors ${
                    isSelected
                      ? `bg-gradient-to-br ${folder.accent} shadow-lg`
                      : "border-slate-200/85 dark:border-white/10 bg-white/75 dark:bg-[#0C101D]/75 hover:border-blue-500/40 dark:hover:border-violet-400/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setVaultTab(folder.id)}
                    className="flex h-full w-full flex-col justify-between p-5 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/5 dark:bg-white/[0.06] text-blue-600 dark:text-violet-300">
                        {isSelected ? (
                          <FolderOpen className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>
                      <span className="rounded-full border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.05] px-3 py-1 font-mono text-xs font-bold text-slate-800 dark:text-white">
                        {folder.count} · Items
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {folder.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {folder.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                      <span>{isSelected ? "Sedang Dibuka" : `Buka ${folder.label}`}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </button>
                </SpotlightTiltCard>
              );
            })}
          </div>
        </Reveal>

        {/* Segmented Pill Switcher + Category Filter + Global X-RAY Toggle */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-6 lg:flex-row">
          <div
            role="tablist"
            aria-label="Pilih kategori arsip portofolio"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 p-1.5 backdrop-blur-xl"
          >
            {[
              { id: "projects" as const, label: "Projects", icon: FolderKanban },
              { id: "certificates" as const, label: "Certificates", icon: Award },
              { id: "stack" as const, label: "Tech Arsenal", icon: Cpu },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = vaultTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setVaultTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="vaultSegmentedActivePill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                        duration: prefersReducedMotion ? 0 : undefined,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 shadow-md"
                    />
                  ) : null}
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {vaultTab === "projects" ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {/* Category Pills */}
              <div
                role="tablist"
                aria-label="Filter kategori project"
                className="flex flex-wrap justify-center gap-1 rounded-full border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#0C101D]/70 p-1.5 backdrop-blur-xl"
              >
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? "text-slate-950 dark:text-slate-950"
                          : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="activeProjectCategory"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                            duration: prefersReducedMotion ? 0 : undefined,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-slate-900/10 dark:bg-white shadow-sm"
                        />
                      ) : null}
                      <span
                        className={
                          isActive ? "font-bold text-slate-900 dark:text-slate-950" : ""
                        }
                      >
                        {category}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Global X-RAY ALL Switch */}
              <button
                type="button"
                onClick={handleToggleGlobalXray}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[11px] font-bold transition-all ${
                  globalXray
                    ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                    : "border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0C101D]/80 text-slate-700 dark:text-slate-300 hover:border-cyan-400/50"
                }`}
              >
                <ScanEye className="h-3.5 w-3.5" />
                <span>{globalXray ? "X-RAY ALL: ON" : "X-RAY ALL"}</span>
              </button>
            </div>
          ) : null}
        </div>

        {/* CONTENT AREA PER TAB */}
        {loading ? (
          <VaultSkeletonGrid />
        ) : vaultTab === "projects" ? (
          filteredProjects.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 dark:border-white/15 p-12 text-center">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Belum ada project pada kategori <span className="font-bold">{activeCategory}</span>.
              </p>
            </div>
          ) : (
            <motion.div
              layout={!prefersReducedMotion}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => {
                  const isXray = xrayMap[project.id] ?? globalXray;
                  const blueprint = resolveProjectBlueprint(project);
                  const cleanHost = extractCleanHost(project.demo_url, project.title);

                  return (
                    <motion.article
                      key={project.id}
                      layout={!prefersReducedMotion}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.96, y: 18 }
                      }
                      animate={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
                      }
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="h-full"
                    >
                      <SpotlightTiltCard
                        tiltMaxDeg={5.5}
                        cursorLabel={isXray ? "SCHEMA" : "VIEW"}
                        className={`flex h-full flex-col rounded-3xl border p-3.5 shadow-sm backdrop-blur-xl transition-colors ${
                          isXray
                            ? "border-cyan-400/50 bg-white/90 dark:bg-[#08111E]/95 shadow-[0_12px_40px_-10px_rgba(6,182,212,0.22)]"
                            : "border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 hover:border-blue-500/50 dark:hover:border-violet-400/50"
                        }`}
                      >
                        {/* =====================================================
                            MACOS BROWSER MOCKUP WINDOW FRAME + X-RAY TOGGLE
                           ===================================================== */}
                        <div className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-100 dark:bg-[#070A14]">
                          {/* Top MacOS Window Chrome Bar */}
                          <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/10 bg-slate-200/75 dark:bg-[#101526] px-3 py-2">
                            {/* Traffic Lights */}
                            <div className="flex items-center gap-1.5">
                              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            </div>

                            {/* URL Address Pill */}
                            <div className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-md bg-white/80 dark:bg-black/40 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                              <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-500" />
                              <span className="truncate">{cleanHost}</span>
                            </div>

                            {/* Interactive X-RAY Toggle Pill */}
                            <button
                              type="button"
                              onClick={() => toggleCardXray(project.id)}
                              title="Intip arsitektur & database (X-Ray Mode)"
                              className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[9.5px] font-extrabold uppercase tracking-wider transition-all ${
                                isXray
                                  ? "bg-cyan-400 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.75)]"
                                  : "bg-slate-900/10 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-cyan-500 hover:text-slate-950"
                              }`}
                            >
                              <ScanEye className="h-2.5 w-2.5" />
                              <span>X-RAY</span>
                            </button>
                          </div>

                          {/* Browser Viewport: UI Screenshot <-> X-Ray Blueprint */}
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <AnimatePresence mode="wait" initial={false}>
                              {!isXray ? (
                                /* MODE 1: VISUAL UI SCREENSHOT */
                                <motion.button
                                  key="ui-view"
                                  type="button"
                                  onClick={() => setSelectedProject(project)}
                                  aria-label={`Lihat detail ${project.title}`}
                                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="relative block h-full w-full text-left"
                                >
                                  {project.image_url ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                      src={project.image_url}
                                      alt={project.title}
                                      loading="lazy"
                                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                  ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600/15 to-violet-600/15 text-slate-400">
                                      <FolderKanban className="h-10 w-10" />
                                    </div>
                                  )}

                                  <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between">
                                    <span className="rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-0.5 text-[10.5px] font-semibold text-white backdrop-blur-md">
                                      {project.category}
                                    </span>
                                    <span className="rounded-full border border-white/20 bg-slate-950/70 px-2 py-0.5 font-mono text-[10.5px] font-bold text-sky-300 backdrop-blur-md">
                                      0{idx + 1}
                                    </span>
                                  </div>
                                </motion.button>
                              ) : (
                                /* MODE 2: CYBER X-RAY ARCHITECTURE & DB SCHEMA BLUEPRINT */
                                <motion.div
                                  key="xray-view"
                                  initial={
                                    prefersReducedMotion
                                      ? { opacity: 1 }
                                      : { opacity: 0, scale: 0.97 }
                                  }
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                                  transition={{ duration: 0.22 }}
                                  onClick={() => setSelectedProject(project)}
                                  className="flex h-full w-full cursor-pointer flex-col justify-between overflow-y-auto bg-[#05101E] p-3.5 text-left text-cyan-50 [background-image:linear-gradient(to_right,rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.08)_1px,transparent_1px)] [background-size:18px_18px]"
                                >
                                  <div>
                                    <div className="flex items-center justify-between">
                                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-cyan-300">
                                        {"// ARCHITECTURE X-RAY"}
                                      </span>
                                      <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan-300">
                                        {blueprint.tables.length} TABLES
                                      </span>
                                    </div>
                                    <p className="mt-1 font-mono text-[10.5px] font-semibold leading-snug text-white">
                                      {blueprint.architecture}
                                    </p>
                                  </div>

                                  {/* Database Entities */}
                                  <div className="my-2">
                                    <p className="mb-1 flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-cyan-300/80">
                                      <Database className="h-2.5 w-2.5" />
                                      Database Models:
                                    </p>
                                    <div className="flex flex-wrap gap-1">
                                      {blueprint.tables.map((tbl) => (
                                        <span
                                          key={tbl}
                                          className="rounded border border-cyan-400/35 bg-cyan-950/70 px-1.5 py-0.5 font-mono text-[9.5px] text-cyan-200"
                                        >
                                          {tbl}
                                        </span>
                                      ))}
                                    </div>
                                  </div>

                                  <p className="truncate font-mono text-[9.5px] text-cyan-300/90">
                                    ▸ {blueprint.highlights[0]}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="mt-4 flex flex-1 flex-col px-1">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left"
                          >
                            <h3 className="text-base sm:text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                              {project.title}
                            </h3>
                          </button>

                          <p className="mt-2 line-clamp-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {project.description}
                          </p>

                          {/* Tech Stack */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {(project.tech_stack ?? []).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-700 dark:text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Actions */}
                          <div className="mt-5 flex items-center gap-2 border-t border-slate-200/70 dark:border-white/10 pt-3.5">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl bg-blue-600/10 dark:bg-violet-500/15 px-3.5 py-2 text-xs font-bold text-blue-700 dark:text-violet-300 transition-colors hover:bg-blue-600 hover:text-white dark:hover:bg-violet-600 dark:hover:text-white"
                            >
                              <span>Details</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>

                            {project.demo_url ? (
                              <a
                                href={project.demo_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                <span>Live Demo</span>
                              </a>
                            ) : null}

                            {project.github_url ? (
                              <a
                                href={project.github_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`GitHub ${project.title}`}
                                className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-500/50"
                              >
                                <Github className="h-4 w-4" />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </SpotlightTiltCard>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )
        ) : vaultTab === "certificates" ? (
          certificates.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 dark:border-white/15 p-12 text-center">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Belum ada sertifikat tersimpan di database.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert) => (
                <SpotlightTiltCard
                  key={cert.id}
                  tiltMaxDeg={6}
                  cursorLabel="ZOOM"
                  className="rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 shadow-sm backdrop-blur-xl transition-colors hover:border-violet-500/50"
                >
                  <button
                    type="button"
                    onClick={() => setActiveLightbox(cert)}
                    aria-label={`Perbesar sertifikat ${cert.title}`}
                    className="flex h-full w-full flex-col p-4 text-left"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border-[6px] border-double border-amber-500/70 bg-slate-100 p-1 shadow-[inset_0_0_0_1px_rgba(120,53,15,0.35),0_12px_32px_-14px_rgba(180,83,9,0.5)] dark:bg-slate-900">
                      {/* Segel medali tahun */}
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 z-20 flex h-11 w-11 flex-col items-center justify-center rounded-full border-2 border-amber-200/80 bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 font-mono text-[9px] font-black leading-none text-amber-950 shadow-lg"
                      >
                        <Award className="h-3 w-3" />
                        <span className="mt-0.5">{cert.year}</span>
                      </span>
                      {/* Kilau kaca bingkai */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-60 transition-transform duration-700 group-hover:translate-x-3"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cert.image_url}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition-all duration-300 group-hover:bg-slate-950/50 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-950 shadow-lg">
                          <Expand className="h-3.5 w-3.5" />
                          <span>Lightbox Preview</span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                      <h3 className="line-clamp-2 text-base font-bold text-slate-900 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
                        {cert.title}
                      </h3>

                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200/70 dark:border-white/10 pt-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 truncate font-medium">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-violet-500" />
                          <span className="truncate">{cert.organizer}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 dark:bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          <Calendar className="h-3 w-3" />
                          {cert.year}
                        </span>
                      </div>
                    </div>
                  </button>
                </SpotlightTiltCard>
              ))}
            </div>
          )
        ) : (
          <div className="mt-8">
            <p className="mb-4 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
              Klik sebuah skill untuk melihat project mana saja yang memakainya
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE_DATA.skills.map((skill) => {
                const isPicked = selectedSkillName === skill.name;
                const usedCount = projects.filter((p) =>
                  projectUsesSkill(p, skill.keywords)
                ).length;
                return (
                  <SpotlightTiltCard
                    key={skill.name}
                    tiltMaxDeg={6}
                    className={`rounded-2xl border backdrop-blur-xl transition-colors ${
                      isPicked
                        ? "border-blue-500/70 dark:border-violet-400/70 bg-blue-500/[0.07] dark:bg-violet-500/10"
                        : "border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85"
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isPicked}
                      onClick={() =>
                        setSelectedSkillName(isPicked ? null : skill.name)
                      }
                      className="block w-full p-5 text-left"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {skill.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {skill.group} • dipakai di {usedCount} project
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold text-blue-600 dark:text-violet-400">
                          {skill.level}
                        </span>
                      </div>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500"
                        />
                      </div>
                    </button>
                  </SpotlightTiltCard>
                );
              })}
            </div>

            <AnimatePresence>
              {selectedSkill ? (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 rounded-3xl border border-blue-500/30 dark:border-violet-400/30 bg-white/85 dark:bg-[#0C101D]/85 p-5 sm:p-6 backdrop-blur-xl"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-violet-400">
                    {selectedSkill.name} dipakai di {skillMatchedProjects.length} project
                  </p>
                  {skillMatchedProjects.length === 0 ? (
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Belum ada project yang tercatat memakai skill ini.
                    </p>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {skillMatchedProjects.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedProject(p)}
                          className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] py-1 pl-1 pr-3.5 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors hover:border-blue-500/60 dark:hover:border-violet-400/60"
                        >
                          {p.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={p.image_url}
                              alt=""
                              className="h-7 w-7 rounded-full object-cover"
                            />
                          ) : null}
                          <span>{p.title.split("—")[0].trim()}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* MODAL 1: DETAIL PROJECT + LENGKAP DENGAN X-RAY BLUEPRINT SECTION */}
      <AnimatePresence>
        {selectedProject && selectedBlueprint ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200/80 dark:border-white/15 bg-white dark:bg-[#0D111F] p-5 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail project"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur transition-colors hover:bg-slate-900"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedProject.image_url ? (
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-100 dark:bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedProject.image_url}
                    alt={selectedProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}

              <div className="mt-5">
                <span className="inline-block rounded-full bg-blue-600/10 dark:bg-violet-500/15 px-3 py-1 font-mono text-xs font-semibold text-blue-600 dark:text-violet-300">
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedProject.description}
                </p>

                {/* Embedded X-Ray Engineering Breakdown inside Modal */}
                <div className="mt-5 rounded-2xl border border-cyan-500/30 bg-[#05101E] p-4 sm:p-5 text-cyan-50">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-400/20 pb-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                      <ScanEye className="h-4 w-4" />
                      X-Ray Architecture Blueprint
                    </span>
                    <span className="font-mono text-[11px] text-cyan-200/80">
                      {selectedBlueprint.architecture}
                    </span>
                  </div>

                  <div className="mt-3">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-cyan-300/80">
                      Relational Tables / Models:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {selectedBlueprint.tables.map((tbl) => (
                        <span
                          key={tbl}
                          className="rounded-lg border border-cyan-400/35 bg-cyan-950/70 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-200"
                        >
                          {tbl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-xs text-slate-200">
                    {selectedBlueprint.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {(selectedProject.tech_stack ?? []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {selectedProject.demo_url ? (
                    <a
                      href={selectedProject.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-bold text-white shadow-md"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Buka Live / Local URL</span>
                    </a>
                  ) : null}
                  {selectedProject.github_url ? (
                    <a
                      href={selectedProject.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-white/15 px-6 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200"
                    >
                      <Github className="h-4 w-4" />
                      <span>Lihat Repositori GitHub</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* MODAL 2: LIGHTBOX PREVIEW SERTIFIKAT */}
      <AnimatePresence>
        {activeLightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setActiveLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-cert-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 14 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D111F] p-3 sm:p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 text-white backdrop-blur transition-colors hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex max-h-[72vh] items-center justify-center overflow-hidden rounded-2xl bg-slate-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeLightbox.image_url}
                  alt={activeLightbox.title}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col gap-1 px-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 id="lightbox-cert-title" className="text-base sm:text-lg font-bold text-white">
                    {activeLightbox.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">{activeLightbox.organizer}</p>
                </div>
                <span className="mt-2 sm:mt-0 inline-flex w-fit items-center gap-1.5 rounded-full bg-violet-500/20 px-3 py-1 font-mono text-xs font-semibold text-violet-300">
                  <Calendar className="h-3.5 w-3.5" />
                  Tahun {activeLightbox.year}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
