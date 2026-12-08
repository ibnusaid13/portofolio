"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Loader2, MessageSquareHeart, Send } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { GuestbookEntry } from "@/types/database";
import { useToast } from "@/components/Toast";

const REACTIONS = [
  { key: "fire", emoji: "🔥", label: "Keren" },
  { key: "clap", emoji: "👏", label: "Apresiasi" },
  { key: "rocket", emoji: "🚀", label: "Mantap" },
] as const;

type ReactionKey = (typeof REACTIONS)[number]["key"];

const LOCAL_KEY = "portfolio-guestbook-local";
const COOLDOWN_KEY = "portfolio-guestbook-last-post";
const COOLDOWN_MS = 30_000;

interface Burst {
  id: number;
  emoji: string;
  dx: number;
  dy: number;
}

export function GuestbookWall() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { showToast } = useToast();

  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [counts, setCounts] = useState<Record<ReactionKey, number>>({
    fire: 0,
    clap: 0,
    rocket: 0,
  });
  const [bursts, setBursts] = useState<Burst[]>([]);

  const loadData = useCallback(async () => {
    if (!isSupabaseConfigured) {
      try {
        const raw = localStorage.getItem(LOCAL_KEY);
        setEntries(raw ? (JSON.parse(raw) as GuestbookEntry[]) : []);
      } catch {
        setEntries([]);
      }
      setLoading(false);
      return;
    }

    const [gbRes, reactRes] = await Promise.all([
      supabase
        .from("guestbook")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(30),
      supabase.from("reactions").select("emoji, count"),
    ]);

    if (!gbRes.error && gbRes.data) setEntries(gbRes.data as GuestbookEntry[]);
    if (!reactRes.error && reactRes.data) {
      const next: Record<ReactionKey, number> = { fire: 0, clap: 0, rocket: 0 };
      for (const row of reactRes.data as { emoji: ReactionKey; count: number }[]) {
        if (row.emoji in next) next[row.emoji] = Number(row.count);
      }
      setCounts(next);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleReact(key: ReactionKey, emoji: string) {
    // Efek partikel emoji
    if (!prefersReducedMotion) {
      const newBursts: Burst[] = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        emoji,
        dx: (Math.random() - 0.5) * 120,
        dy: -(50 + Math.random() * 70),
      }));
      setBursts((prev) => [...prev, ...newBursts]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => !newBursts.some((n) => n.id === b.id)));
      }, 1000);
    }

    setCounts((prev) => ({ ...prev, [key]: prev[key] + 1 }));
    if (isSupabaseConfigured) {
      const { error } = await supabase.rpc("increment_reaction", { reaction_key: key });
      if (error) {
        setCounts((prev) => ({ ...prev, [key]: Math.max(0, prev[key] - 1) }));
      }
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const n = name.trim();
    const m = message.trim();

    if (n.length < 2 || m.length < 3) {
      showToast({
        type: "error",
        title: "Lengkapi dulu ya",
        description: "Nama minimal 2 karakter dan pesan minimal 3 karakter.",
      });
      return;
    }

    try {
      const last = Number(localStorage.getItem(COOLDOWN_KEY) ?? 0);
      if (Date.now() - last < COOLDOWN_MS) {
        showToast({
          type: "error",
          title: "Sebentar dulu",
          description: "Tunggu sekitar 30 detik sebelum mengirim ucapan lagi.",
        });
        return;
      }
    } catch {
      // abaikan jika localStorage tidak tersedia
    }

    setSubmitting(true);
    try {
      if (!isSupabaseConfigured) {
        const entry: GuestbookEntry = {
          id: `local-${Date.now()}`,
          name: n,
          message: m,
          created_at: new Date().toISOString(),
        };
        const next = [entry, ...entries].slice(0, 30);
        setEntries(next);
        localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
        showToast({
          type: "success",
          title: "Mode pratinjau",
          description: "Ucapan hanya tersimpan di browser ini sampai Supabase terhubung.",
        });
      } else {
        const { error } = await supabase.from("guestbook").insert([{ name: n, message: m }]);
        if (error) throw error;
        showToast({ type: "success", title: "Terima kasih atas ucapannya!" });
        await loadData();
      }
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      setName("");
      setMessage("");
    } catch (err) {
      showToast({
        type: "error",
        title: "Gagal mengirim ucapan",
        description: err instanceof Error ? err.message : "Coba lagi nanti.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 p-6 sm:p-8 shadow-sm backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-violet-400">
            <MessageSquareHeart className="h-3.5 w-3.5" />
            Guestbook Wall
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
            Tinggalkan jejak di sini
          </h3>
        </div>

        {/* Reaction buttons */}
        <div className="relative flex items-center gap-2">
          {REACTIONS.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => handleReact(r.key, r.emoji)}
              aria-label={`${r.label}: ${counts[r.key]} reaksi`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-1.5 text-sm font-bold text-slate-800 dark:text-slate-100 transition-transform hover:-translate-y-0.5 hover:border-blue-500/50 active:scale-95 dark:hover:border-violet-400/50"
            >
              <span aria-hidden="true">{r.emoji}</span>
              <span className="font-mono text-xs">{counts[r.key]}</span>
            </button>
          ))}

          {/* Partikel emoji */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            <AnimatePresence>
              {bursts.map((b) => (
                <motion.span
                  key={b.id}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.8 }}
                  animate={{ opacity: 0, x: b.dx, y: b.dy, scale: 1.4 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="absolute left-1/2 top-1/2 text-lg"
                >
                  {b.emoji}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <form onSubmit={handleSubmit} className="space-y-3 lg:col-span-2">
          <input
            type="text"
            required
            minLength={2}
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama kamu"
            aria-label="Nama"
            className="w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 dark:focus:border-violet-400 focus:outline-none"
          />
          <textarea
            required
            minLength={3}
            maxLength={280}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis ucapan singkat (maks. 280 karakter)"
            aria-label="Ucapan"
            className="w-full resize-none rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 dark:focus:border-violet-400 focus:outline-none"
          />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-slate-400">{message.length}/280</span>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-bold text-white shadow-md disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>Kirim ucapan</span>
            </button>
          </div>
        </form>

        <div className="lg:col-span-3">
          <div className="max-h-[300px] space-y-2.5 overflow-y-auto pr-1">
            {loading ? (
              <div className="space-y-2.5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-16 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800/70"
                  />
                ))}
              </div>
            ) : entries.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                Belum ada ucapan. Jadilah yang pertama!
              </p>
            ) : (
              entries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {entry.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] text-slate-400">
                      {new Date(entry.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                  {/* React meng-escape teks, jadi aman dari injeksi HTML */}
                  <p className="mt-1 whitespace-pre-line break-words text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {entry.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
