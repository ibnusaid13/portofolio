"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface SpotlightTiltCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMaxDeg?: number;
  spotlightColor?: string;
  cursorLabel?: string;
}

/**
 * Kartu interaktif 3D Perspective Tilt + Live Radial Mouse Spotlight Glow.
 * Seluruh kalkulasi berjalan di GPU via Framer Motion MotionValues (0 React re-render!).
 */
export function SpotlightTiltCard({
  children,
  className = "",
  tiltMaxDeg = 7,
  spotlightColor = "rgba(99, 102, 241, 0.22)",
  cursorLabel,
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 280, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 280, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    mouseX.set(localX);
    mouseY.set(localY);
    spotlightOpacity.set(1);

    const pctX = localX / rect.width - 0.5;
    const pctY = localY / rect.height - 0.5;

    rotateXRaw.set(-pctY * tiltMaxDeg * 2);
    rotateYRaw.set(pctX * tiltMaxDeg * 2);
  }

  function handleMouseLeave() {
    spotlightOpacity.set(0);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      data-cursor-label={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              transformPerspective: 1000,
            }
      }
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Dynamic Cursor-Following Radial Spotlight */}
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          style={{
            background: spotlightBg,
            opacity: spotlightOpacity,
          }}
          className="pointer-events-none absolute -inset-px z-10 rounded-[inherit] transition-opacity duration-300"
        />
      ) : null}

      {children}
    </motion.div>
  );
}
