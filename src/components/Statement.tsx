"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { DM_Serif_Display, Cinzel_Decorative } from "next/font/google";
import { useMode } from "../context/ModeContext";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const decorative = Cinzel_Decorative({ subsets: ["latin"], weight: ["700"] });

type Mode = "motion" | "experimental" | "design";

const STATEMENTS: Record<
  Mode,
  { title: string[]; body: string[]; accent: string }
> = {
  motion: {
    title: ["Motion as Control"],
    body: [
      "Motion here is deliberate.",
      "Every movement serves rhythm, clarity, and timing.",
      "Nothing moves without reason.",
    ],
    accent: "rgba(120,255,255,0.35)",
  },
  experimental: {
    title: ["Creation begins with uncertainty."],
    body: [
      "Structure dissolves.",
      "Fragments search for meaning through motion, material, and chance.",
      "Discovery happens between states.",
    ],
    accent: "rgba(255,120,200,0.35)",
  },
  design: {
    title: ["Design is decision."],
    body: [
      "What remains is intentional.",
      "What moves has purpose.",
      "What stays silent holds authority.",
    ],
    accent: "rgba(240,240,255,0.3)",
  },
};

export default function Statement() {
  const { mode: contextMode } = useMode();
  const safeMode: Mode =
    contextMode === "motion" ||
    contextMode === "experimental" ||
    contextMode === "design"
      ? contextMode
      : "design";

  const content = STATEMENTS[safeMode];
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const [particles, setParticles] = useState<
    { x: number; y: number; size: number; opacity: number }[]
  >([]);

  useEffect(() => {
    setMounted(true);

    if (safeMode === "motion") {
      const tempParticles = Array.from({ length: 90 }).map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 5 + 2,
        opacity: Math.random() * 0.4 + 0.15,
      }));

      setParticles(tempParticles);
    }
  }, [safeMode]);

  const { scrollY } = useScroll();

  const isMobile =
    typeof window !== "undefined" ? window.innerWidth < 768 : false;
  const scrollRange = isMobile ? [0, 600] : [0, 1200];

  const transformsTitle = content.title.map((_, i) =>
    useTransform(scrollY, scrollRange, [i % 2 === 0 ? -400 : 400, 0])
  );

  const transformsBody = content.body.map((_, i) =>
    useTransform(scrollY, scrollRange, [i % 2 === 0 ? 400 : -400, 0])
  );

  if (!mounted) return null;

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0e0e0e] px-4 md:px-8"
    >
      {/* AMBIENCE */}
      {safeMode === "motion" &&
        particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: p.size,
              height: p.size,
              top: p.y,
              left: p.x,
              opacity: p.opacity,
            }}
            animate={{
              y: [p.y, p.y - 25, p.y],
              opacity: [p.opacity, 0.05, p.opacity],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}

      {/* ✅ EXPERIMENTAL — دقیقاً مطابق Hero */}
      {safeMode === "experimental" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: "rgba(255,80,180,0.08)",
          }}
        />
      )}

      {safeMode === "design" && (
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute rounded-full"
            style={{
              width: 260,
              height: 260,
              top: "35%",
              left: "20%",
              backgroundColor: "rgba(180,240,255,0.1)",
              filter: "blur(40px)",
              boxShadow: "0 0 90px rgba(180,240,255,0.15)",
            }}
          />
        </div>
      )}

      {/* CONTENT */}
      <div
        className={`relative z-10 max-w-3xl text-center flex flex-col items-center ${
          safeMode === "experimental"
            ? decorative.className
            : serif.className
        }`}
      >
        {content.title.map((line, i) => (
          <motion.h2
            key={i}
            style={{
              x: transformsTitle[i],
              textShadow:
                safeMode !== "design"
                  ? `0 0 28px ${content.accent}`
                  : undefined,
            }}
            className="text-[2.2rem] md:text-[3rem] leading-tight mb-10 text-[#F5F5F5] w-full"
          >
            {line}
          </motion.h2>
        ))}

        {content.body.map((line, i) => (
          <motion.p
            key={i}
            style={{ x: transformsBody[i] }}
            className="text-sm md:text-base leading-relaxed tracking-wide text-neutral-300 mb-2 w-full"
          >
            {line}
          </motion.p>
        ))}

        <div
          className="mx-auto mt-16 h-px w-32"
          style={{
            background: `linear-gradient(to right, transparent, ${content.accent}, transparent)`,
          }}
        />
      </div>
    </section>
  );
}
