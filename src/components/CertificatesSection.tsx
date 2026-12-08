"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Calendar, Building2, Expand, X } from "lucide-react";
import { FALLBACK_CERTIFICATES } from "@/data/profile";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { Certificate } from "@/types/database";
import { Reveal } from "@/components/Reveal";

function CertificateSkeletonGrid() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/75 dark:bg-slate-900/65 p-4 shadow-sm"
        >
          <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 space-y-2.5 px-1">
            <div className="h-5 w-4/5 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-3/5 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CertificatesSection() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeLightbox, setActiveLightbox] = useState<Certificate | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let isMounted = true;

    async function fetchCertificates() {
      setLoading(true);
      if (!isSupabaseConfigured) {
        await new Promise((resolve) => setTimeout(resolve, 450));
        if (isMounted) {
          setCertificates(FALLBACK_CERTIFICATES);
          setLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("created_at", { ascending: false });

      if (isMounted) {
        if (!error && data) {
          setCertificates(data as Certificate[]);
        }
        setLoading(false);
      }
    }

    fetchCertificates();
    return () => {
      isMounted = false;
    };
  }, []);

  // Dukungan tombol ESC untuk menutup Lightbox
  useEffect(() => {
    if (!activeLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLightbox]);

  return (
    <section id="sertifikat" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 dark:border-emerald-500/30 bg-emerald-50/80 dark:bg-emerald-950/50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Award className="h-3.5 w-3.5" />
              Sertifikat & Pencapaian Lomba
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Kompetisi, Sertifikasi & Penghargaan
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Klik pada kartu sertifikat untuk membuka tampilan penuh (Lightbox Preview)
            </p>
          </div>
        </Reveal>

        {loading ? (
          <CertificateSkeletonGrid />
        ) : certificates.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-12 text-center">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Belum ada data sertifikat di database.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <Reveal key={cert.id} delay={Math.min(idx * 0.07, 0.25)}>
                <button
                  type="button"
                  onClick={() => setActiveLightbox(cert)}
                  aria-label={`Perbesar sertifikat ${cert.title}`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/70 p-4 text-left shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/60 dark:hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition-all duration-300 group-hover:bg-slate-950/45 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-lg">
                        <Expand className="h-3.5 w-3.5" />
                        <span>Perbesar</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                    <h3 className="line-clamp-2 text-base font-bold text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {cert.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 dark:border-slate-800/80 pt-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 truncate font-medium">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span className="truncate">{cert.organizer}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-semibold text-slate-700 dark:text-slate-300">
                        <Calendar className="h-3 w-3" />
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Full Preview Modal */}
      <AnimatePresence>
        {activeLightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setActiveLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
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
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-slate-900 p-3 sm:p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 text-white backdrop-blur transition-colors hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-h-[72vh] overflow-hidden rounded-2xl bg-slate-950 flex items-center justify-center">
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
                  <p className="text-xs sm:text-sm text-slate-300">
                    {activeLightbox.organizer}
                  </p>
                </div>
                <span className="mt-2 sm:mt-0 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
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
