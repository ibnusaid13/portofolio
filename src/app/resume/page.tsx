"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { FALLBACK_PROJECTS, PROFILE_DATA } from "@/data/profile";

export default function ResumePage() {
  const { contact } = PROFILE_DATA;

  return (
    <div className="min-h-screen bg-slate-200 py-8 print:bg-white print:py-0 dark:bg-slate-900">
      {/* Toolbar (tidak ikut tercetak) */}
      <div className="sticky top-3 z-20 mx-auto mb-5 flex max-w-[820px] items-center justify-between rounded-full bg-slate-200/90 px-3 py-2 backdrop-blur print:hidden dark:bg-slate-900/90">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Beranda
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-blue-700"
        >
          <Printer className="h-3.5 w-3.5" />
          Cetak / Simpan PDF
        </button>
      </div>

      {/* Lembar CV: selalu terang agar hasil cetak bersih */}
      <article className="mx-auto max-w-[820px] bg-white px-8 py-10 text-slate-900 shadow-xl print:max-w-none print:px-0 print:py-0 print:shadow-none sm:px-12">
        <header className="border-b-2 border-slate-900 pb-5">
          <h1 className="text-3xl font-black tracking-tight">{PROFILE_DATA.name}</h1>
          <p className="mt-1 text-sm font-semibold text-slate-600">{PROFILE_DATA.headline}</p>
          <p className="mt-3 break-words text-xs text-slate-600">
            {contact.email} &nbsp;•&nbsp; {contact.linkedin.replace("https://", "")}
            &nbsp;•&nbsp; {contact.github.replace("https://", "")}
            &nbsp;•&nbsp; {contact.location}
          </p>
        </header>

        <section className="mt-5">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Ringkasan</h2>
          <div className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700">
            {PROFILE_DATA.aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Keahlian</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {PROFILE_DATA.skills.map((s) => s.name).join(" • ")}
          </p>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Project</h2>
          <div className="mt-2 space-y-3">
            {FALLBACK_PROJECTS.map((p) => (
              <div key={p.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-bold">{p.title}</h3>
                  <span className="shrink-0 text-[11px] text-slate-500">{p.category}</span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{p.description}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                  {(p.tech_stack ?? []).join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 break-inside-avoid">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Pendidikan</h2>
          <div className="mt-2 space-y-2">
            {PROFILE_DATA.educationTimeline.map((e) => (
              <div key={e.title}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-bold">{e.title}</h3>
                  <span className="shrink-0 text-[11px] text-slate-500">{e.period}</span>
                </div>
                <p className="text-xs text-slate-600">{e.institution}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
