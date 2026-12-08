"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Kursor interaktif bergaya agency/editorial (khusus perangkat mouse/trackpad `pointer: fine`).
 * Otomatis nonaktif di layar sentuh HP & saat prefers-reduced-motion aktif sehingga 0% membebani HP.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest("[data-cursor-label]") as HTMLElement | null;
      if (labeledEl) {
        setCursorLabel(labeledEl.getAttribute("data-cursor-label") || "");
        setIsHoveringInteractive(true);
        return;
      }

      const clickable = target.closest("a, button, input, textarea, [role='tab']");
      setCursorLabel("");
      setIsHoveringInteractive(Boolean(clickable));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled) return null;

  const hasLabel = cursorLabel.length > 0;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: hasLabel ? 74 : isHoveringInteractive ? 40 : 20,
        height: hasLabel ? 32 : isHoveringInteractive ? 40 : 20,
        opacity: 1,
      }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className={`pointer-events-none fixed top-0 left-0 z-[95] hidden md:flex items-center justify-center rounded-full backdrop-blur-md transition-colors duration-150 ${
        hasLabel
          ? "border border-white/30 bg-gradient-to-r from-blue-600/90 to-violet-600/90 text-[10px] font-mono font-bold uppercase tracking-widest text-white shadow-lg shadow-indigo-500/40"
          : isHoveringInteractive
          ? "border border-blue-500/70 dark:border-violet-400/80 bg-blue-500/15 dark:bg-violet-400/15"
          : "border border-slate-900/35 dark:border-white/40 bg-transparent"
      }`}
    >
      {hasLabel ? <span>{cursorLabel}</span> : null}
    </motion.div>
  );
}
