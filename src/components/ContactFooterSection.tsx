"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { Reveal } from "@/components/Reveal";
import { useToast } from "@/components/Toast";
import { SpotlightTiltCard } from "@/components/SpotlightTiltCard";
import { Magnetic } from "@/components/Magnetic";
import { ScrambleText } from "@/components/ScrambleText";
import { GuestbookWall } from "@/components/GuestbookWall";

export function ContactFooterSection() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || !trimmedEmail.includes("@") || trimmedMessage.length < 5) {
      showToast({
        type: "error",
        title: "Mohon lengkapi form dengan benar",
        description: "Pastikan nama, alamat email aktif, dan isi pesan sudah terisi.",
      });
      return;
    }

    setSubmitting(true);
    try {
      if (!isSupabaseConfigured) {
        await new Promise((resolve) => setTimeout(resolve, 550));
        showToast({
          type: "success",
          title: "Mode Pratinjau: Pesan Tervalidasi!",
          description:
            "Hubungkan NEXT_PUBLIC_SUPABASE_URL di .env.local agar pesan tersimpan langsung ke tabel messages.",
        });
      } else {
        const { error } = await supabase.from("messages").insert([
          {
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          },
        ]);

        if (error) throw error;

        showToast({
          type: "success",
          title: "Pesan berhasil terkirim!",
          description: "Terima kasih telah menghubungi saya. Pesan Anda sudah tersimpan.",
        });
      }

      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Terjadi kendala saat mengirim pesan.";
      showToast({
        type: "error",
        title: "Gagal mengirim pesan",
        description: errorMessage,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const socialLinks = [
    {
      label: "Email",
      value: PROFILE_DATA.contact.email,
      href: `mailto:${PROFILE_DATA.contact.email}`,
      icon: Mail,
    },
    {
      label: "Instagram",
      value: PROFILE_DATA.contact.instagramHandle,
      href: PROFILE_DATA.contact.instagram,
      icon: Instagram,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/ibnu-said",
      href: PROFILE_DATA.contact.linkedin,
      icon: Linkedin,
    },
    {
      label: "GitHub",
      value: "Repositori & Kode Sumber",
      href: PROFILE_DATA.contact.github,
      icon: Github,
    },
  ];

  return (
    <>
      <section id="kontak" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-violet-400">
                04 // GET IN TOUCH
              </span>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                <ScrambleText text="START A" />{" "}
                <span className="font-serif italic font-normal bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                  conversation.
                </span>
              </h2>
              <p className="mt-1 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Tertarik berkolaborasi, menawarkan peluang magang/proyek, atau berdiskusi seputar pengembangan web? Kirim pesan langsung ke kotak masuk Supabase saya.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Contact Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <SpotlightTiltCard
                tiltMaxDeg={3}
                className="h-full rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 shadow-sm backdrop-blur-xl"
              >
                <form
                  onSubmit={handleSubmit}
                  className="flex h-full flex-col justify-between p-6 sm:p-8"
                >
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Hubungi Saya
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Pesan Anda akan langsung tersimpan secara aman di database.
                    </p>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                        >
                          Nama Anda
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          minLength={2}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Masukkan nama lengkap"
                          className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 dark:focus:border-violet-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                        >
                          Email Anda
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nama@email.com"
                          className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 dark:focus:border-violet-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                      >
                        Pesan / Kebutuhan Proyek
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        minLength={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ceritakan ide proyek, kolaborasi, atau pertanyaan Anda..."
                        className="mt-2 w-full resize-y rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-600 dark:focus:border-violet-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-end">
                    <Magnetic strength={0.22} className="w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition-all duration-300 hover:shadow-indigo-600/45 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Mengirim Pesan...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>Kirim Pesan</span>
                          </>
                        )}
                      </button>
                    </Magnetic>
                  </div>
                </form>
              </SpotlightTiltCard>
            </Reveal>

            {/* Right 5 Cols: Find Me Card + Visual Snapshot */}
            <Reveal delay={0.16} className="lg:col-span-5">
              <SpotlightTiltCard
                tiltMaxDeg={4}
                className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#0C101D]/85 p-6 sm:p-7 shadow-sm backdrop-blur-xl"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Find Me
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Terhubung langsung melalui kanal sosial & profesional
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {socialLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                          rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                          className="group/item flex items-center justify-between rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/75 dark:bg-white/[0.03] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/50 dark:hover:border-violet-400/50"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-violet-600/15 text-blue-600 dark:text-violet-300">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                {item.label}
                              </p>
                              <p className="truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                                {item.value}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-blue-600 dark:group-hover/item:text-violet-300" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Personal Activity Snapshot Card */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10">
                  <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROFILE_DATA.activityPhotoUrl}
                      alt={`${PROFILE_DATA.name} outdoors`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
                      <span className="font-serif italic">
                        Exploring ideas beyond the screen
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-sky-300">
                        <MapPin className="h-3 w-3" />
                        {PROFILE_DATA.contact.location}
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightTiltCard>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-8">
            <GuestbookWall />
          </Reveal>
        </div>
      </section>

      {/* EDITORIAL LUXURY FOOTER WITH GLOWING GRADIENT TOP LINE */}
      <footer className="relative mt-8 overflow-hidden bg-white/80 dark:bg-[#05070E] pt-14 pb-10 backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-violet-500"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 border-b border-slate-200/80 dark:border-white/10 pb-10 text-center md:flex-row md:text-left">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                READY TO BUILD SOMETHING GREAT?
              </p>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                <ScrambleText text="LET'S" />{" "}
                <span className="font-serif italic font-normal bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-sky-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                  collaborate.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-blue-500/50"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-violet-400" />
                  <span>{PROFILE_DATA.contact.email}</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href={PROFILE_DATA.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-violet-500/50"
                >
                  <Instagram className="h-3.5 w-3.5 text-violet-500" />
                  <span>{PROFILE_DATA.contact.instagramHandle}</span>
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()}{" "}
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {PROFILE_DATA.name}
              </span>
              . Crafted with Next.js, Tailwind CSS, Framer Motion & Supabase.
            </p>

            <div className="flex items-center gap-3">
              <Link
                href="/resume"
                className="font-mono text-xs font-semibold text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-violet-400"
              >
                /resume
              </Link>
              <Link
                href="/admin"
                className="font-mono text-xs font-semibold text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-violet-400"
              >
                /admin
              </Link>
              <Magnetic strength={0.35}>
                <a
                  href="#beranda"
                  aria-label="Kembali ke atas"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-500/50"
                >
                  <ArrowUp className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
