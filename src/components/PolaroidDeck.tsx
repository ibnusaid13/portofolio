"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, MapPin, Shuffle } from "lucide-react";
import { PROFILE_DATA, type PolaroidMoment } from "@/data/profile";

/**
 * Tumpukan kartu foto Polaroid interaktif (Shuffle Deck).
 * Pengunjung dapat mengklik kartu paling atas ATAU men-swipe/melempar ke kiri/kanan
 * untuk memindahkan kartu ke urutan belakang tumpukan secara mulus!
 */
export function PolaroidDeck() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [deck, setDeck] = useState<PolaroidMoment[]>(PROFILE_DATA.polaroidMoments);
  const [activeNumber, setActiveNumber] = useState(1);

  function shuffleTopToBack() {
    setDeck((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
    setActiveNumber((prev) => (prev % PROFILE_DATA.polaroidMoments.length) + 1);
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/85 dark:border-white/10 bg-white/80 dark:bg-[#0C101D]/80 p-5 sm:p-6 shadow-sm backdrop-blur-xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-blue-600 dark:text-violet-400">
          <Camera className="h-3.5 w-3.5" />
          POLAROID DECK
        </span>

        <button
          type="button"
          onClick={shuffleTopToBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.05] px-3 py-1 font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
        >
          <Shuffle className="h-3 w-3" />
          <span>
            {String(activeNumber).padStart(2, "0")} /{" "}
            {String(PROFILE_DATA.polaroidMoments.length).padStart(2, "0")}
          </span>
        </button>
      </div>

      {/* Interactive Stacked Polaroid Arena */}
      <div
        data-cursor-label="SHUFFLE ↻"
        className="relative mx-auto my-5 flex h-[310px] w-full max-w-[255px] items-center justify-center select-none"
      >
        {deck
          .slice(0, 4)
          .reverse()
          .map((card, reversedIdx, visibleArr) => {
            const stackIndex = visibleArr.length - 1 - reversedIdx; // 0 = kartu paling depan
            const isFront = stackIndex === 0;

            return (
              <motion.div
                key={card.id}
                layout={!prefersReducedMotion}
                drag={isFront && !prefersReducedMotion ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.75}
                onDragEnd={(_e, info) => {
                  if (Math.abs(info.offset.x) > 55) {
                    shuffleTopToBack();
                  }
                }}
                onClick={isFront ? shuffleTopToBack : undefined}
                animate={{
                  scale: 1 - stackIndex * 0.048,
                  y: stackIndex * 10,
                  rotate: prefersReducedMotion ? 0 : isFront ? card.rotation : card.rotation * 1.4,
                  opacity: 1 - stackIndex * 0.18,
                  zIndex: 20 - stackIndex,
                }}
                whileHover={
                  isFront && !prefersReducedMotion
                    ? { scale: 1.03, rotate: 0, y: -4 }
                    : undefined
                }
                whileTap={isFront && !prefersReducedMotion ? { scale: 0.98 } : undefined}
                transition={{
                  type: "spring",
                  stiffness: 290,
                  damping: 24,
                }}
                className={`absolute inset-x-0 mx-auto w-[236px] sm:w-[248px] rounded-2xl border border-slate-200/90 bg-[#FDFCF8] p-3 pb-4 text-slate-900 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)] dark:shadow-[0_22px_50px_-12px_rgba(0,0,0,0.75)] ${
                  isFront ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                }`}
              >
                {/* Decorative Translucent Washi Tape on Top */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-sm border border-amber-900/10 bg-amber-200/65 backdrop-blur-sm"
                />

                {/* Polaroid Photo Square */}
                <div className="relative aspect-[4/4] w-full overflow-hidden rounded-lg bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.imageUrl}
                    alt={card.caption}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 rounded-full bg-slate-950/70 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-white backdrop-blur-md">
                    {card.year}
                  </div>
                </div>

                {/* Handwritten-style Editorial Serif Caption on Polaroid Chin */}
                <div className="mt-3 px-0.5">
                  <p className="line-clamp-2 font-serif italic text-xs leading-snug text-slate-800">
                    &ldquo;{card.caption}&rdquo;
                  </p>
                  <div className="mt-2 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-wider text-slate-500">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-2.5 w-2.5 text-blue-600" />
                      {card.locationTag}
                    </span>
                    <span className="font-bold text-indigo-600">TAP / SWIPE</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
      </div>

      {/* Footer Hint */}
      <p className="text-center font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
        Klik atau geser kartu Polaroid ke samping untuk mengganti foto
      </p>
    </div>
  );
}
