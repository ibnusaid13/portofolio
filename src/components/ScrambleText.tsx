"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#✦";

interface ScrambleTextProps {
  text: string;
  className?: string;
  scrambleOnHover?: boolean;
}

/**
 * Efek dekode huruf bergaya cipher/editorial saat masuk layar (scroll-in) atau saat di-hover.
 */
export function ScrambleText({
  text,
  className = "",
  scrambleOnHover = true,
}: ScrambleTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(spanRef, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const animRef = useRef<number | null>(null);

  const triggerScramble = useCallback(() => {
    if (prefersReducedMotion) {
      setDisplay(text);
      return;
    }

    if (animRef.current) window.clearInterval(animRef.current);

    let iteration = 0;
    animRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.55;
      if (iteration >= text.length) {
        if (animRef.current) window.clearInterval(animRef.current);
        setDisplay(text);
      }
    }, 28);
  }, [prefersReducedMotion, text]);

  useEffect(() => {
    if (isInView) {
      triggerScramble();
    }
    return () => {
      if (animRef.current) window.clearInterval(animRef.current);
    };
  }, [isInView, triggerScramble]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={scrambleOnHover ? triggerScramble : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
