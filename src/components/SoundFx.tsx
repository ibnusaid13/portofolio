"use client";

import { useEffect } from "react";
import { playTick } from "@/lib/sound";

/** Memasang suara klik/hover halus pada semua link & tombol (hanya jika diaktifkan). */
export function SoundFx() {
  useEffect(() => {
    let lastHover: Element | null = null;

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement | null)?.closest("a, button");
      if (el && el !== lastHover) {
        lastHover = el;
        playTick(1200, 0.025, 0.012);
      } else if (!el) {
        lastHover = null;
      }
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest("a, button")) {
        playTick(620, 0.06, 0.03);
      }
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("click", onClick, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
