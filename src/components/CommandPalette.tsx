"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  CornerDownLeft,
  FileText,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  type LucideIcon,
} from "lucide-react";
import { FALLBACK_PROJECTS, PROFILE_DATA } from "@/data/profile";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { isSoundEnabled, playTick, setSoundEnabled } from "@/lib/sound";
import type { Project } from "@/types/database";
import { useTheme } from "@/components/ThemeProvider";
import { useToast } from "@/components/Toast";

export const OPEN_PALETTE_EVENT = "open-command-palette";
export const OPEN_PROJECT_EVENT = "open-project";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: LucideIcon;
  keywords: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [soundOn, setSoundOn] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIdx(0);
  }, []);

  // Shortcut Ctrl/Cmd + K dan event dari tombol navbar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  // Saat dibuka: sinkronkan status suara, ambil daftar project terbaru, fokus ke input
  useEffect(() => {
    if (!open) return;
    setSoundOn(isSoundEnabled());
    window.setTimeout(() => inputRef.current?.focus(), 30);

    if (isSupabaseConfigured) {
      supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false })
        .then(({ data, error }) => {
          if (!error && data) setProjects(data as Project[]);
        });
    }
  }, [open]);

  const goTo = useCallback(
    (hash: string) => {
      close();
      if (window.location.pathname !== "/") {
        router.push(`/${hash}`);
      } else {
        document.querySelector(hash)?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [close, prefersReducedMotion, router]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const nav: PaletteItem[] = [
      { id: "nav-home", label: "Beranda", hint: "Lompat ke atas", group: "Navigasi", icon: Home, keywords: "home beranda hero", run: () => goTo("#beranda") },
      { id: "nav-about", label: "Tentang & Skills", hint: "Profil dan tech stack", group: "Navigasi", icon: Briefcase, keywords: "about tentang skills", run: () => goTo("#tentang") },
      { id: "nav-vault", label: "Portfolio Vault", hint: "Project dan sertifikat", group: "Navigasi", icon: FolderKanban, keywords: "project portofolio sertifikat vault", run: () => goTo("#portofolio") },
      { id: "nav-contact", label: "Kontak & Guestbook", hint: "Kirim pesan", group: "Navigasi", icon: Mail, keywords: "contact kontak guestbook", run: () => goTo("#kontak") },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title.split("—")[0].trim(),
      hint: p.category,
      group: "Project",
      icon: FolderKanban,
      keywords: `${p.title} ${p.category} ${(p.tech_stack ?? []).join(" ")}`,
      run: () => {
        goTo("#portofolio");
        window.setTimeout(
          () => window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: p })),
          prefersReducedMotion ? 50 : 450
        );
      },
    }));

    const actions: PaletteItem[] = [
      {
        id: "act-copy-email",
        label: "Salin email",
        hint: PROFILE_DATA.contact.email,
        group: "Aksi",
        icon: Mail,
        keywords: "copy email salin kontak",
        run: async () => {
          close();
          try {
            await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
            showToast({ type: "success", title: "Email disalin", description: PROFILE_DATA.contact.email });
          } catch {
            showToast({ type: "error", title: "Gagal menyalin", description: PROFILE_DATA.contact.email });
          }
        },
      },
      {
        id: "act-theme",
        label: theme === "dark" ? "Ganti ke Light Mode" : "Ganti ke Dark Mode",
        hint: "Ubah tema",
        group: "Aksi",
        icon: theme === "dark" ? Sun : Moon,
        keywords: "theme tema dark light mode",
        run: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: "act-sound",
        label: soundOn ? "Matikan efek suara" : "Nyalakan efek suara",
        hint: "Suara klik halus",
        group: "Aksi",
        icon: soundOn ? VolumeX : Volume2,
        keywords: "sound suara audio mute",
        run: () => {
          const next = !isSoundEnabled();
          setSoundEnabled(next);
          if (next) playTick(740, 0.08, 0.04);
          close();
        },
      },
      {
        id: "act-resume",
        label: "Buka Resume / CV",
        hint: "Halaman siap cetak",
        group: "Aksi",
        icon: FileText,
        keywords: "resume cv cetak pdf",
        run: () => {
          close();
          router.push("/resume");
        },
      },
      {
        id: "act-github",
        label: "Buka GitHub",
        hint: "github.com/ibnusaid13",
        group: "Tautan",
        icon: Github,
        keywords: "github kode repo",
        run: () => {
          close();
          window.open(PROFILE_DATA.contact.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        label: "Buka LinkedIn",
        hint: "linkedin.com/in/ibnu-said",
        group: "Tautan",
        icon: Linkedin,
        keywords: "linkedin profesional",
        run: () => {
          close();
          window.open(PROFILE_DATA.contact.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...nav, ...projectItems, ...actions];
  }, [close, goTo, prefersReducedMotion, projects, router, showToast, soundOn, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      `${it.label} ${it.hint} ${it.group} ${it.keywords}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIdx]?.run();
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
          onClick={close}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/70 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu pintas"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] as const }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white dark:bg-[#0D111F] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200/80 dark:border-white/10 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Cari project, halaman, atau aksi..."
                aria-label="Cari perintah"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <kbd className="hidden shrink-0 rounded border border-slate-200 dark:border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 sm:inline">
                ESC
              </kbd>
            </div>

            <ul role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;
                </li>
              ) : (
                filtered.map((it, idx) => {
                  const Icon = it.icon;
                  const isActive = idx === activeIdx;
                  const showGroup = idx === 0 || filtered[idx - 1].group !== it.group;
                  return (
                    <li key={it.id} role="presentation">
                      {showGroup ? (
                        <p className="px-3 pb-1 pt-3 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                          {it.group}
                        </p>
                      ) : null}
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={it.run}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? "bg-blue-600 text-white dark:bg-violet-600"
                            : "text-slate-800 dark:text-slate-100"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{it.label}</span>
                          <span
                            className={`block truncate text-[11px] ${
                              isActive ? "text-white/80" : "text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            {it.hint}
                          </span>
                        </span>
                        {isActive ? <CornerDownLeft className="h-3.5 w-3.5 shrink-0" /> : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-slate-200/80 dark:border-white/10 px-4 py-2 font-mono text-[10px] text-slate-400">
              <span>↑↓ pilih • Enter jalankan</span>
              <span>Ctrl/⌘ + K</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
