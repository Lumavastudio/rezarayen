"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import Link from "next/link";
import { DM_Serif_Display, Cinzel_Decorative } from "next/font/google";
import { useMode } from "../context/ModeContext";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const decorative = Cinzel_Decorative({ subsets: ["latin"], weight: ["700"] });

type Mode = "motion" | "experimental" | "design";

const worlds = [
  { title: "Motion", subtitle: "Control · Rhythm", href: "/works/commercial", side: "left" },
  { title: "Experimental", subtitle: "Process · Instability", href: "/works/experimental", side: "right" },
  { title: "Design", subtitle: "Structure · Intention", href: "/works/design", side: "left" },
];

const EXPERIMENTAL_OVERLAY_BG = "rgba(255, 80, 180, 0.08)";

export default function SelectedWorlds() {
  const { mode } = useMode();
  const safeMode: Mode =
    mode === "motion" || mode === "experimental" || mode === "design"
      ? mode
      : "motion";

  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const springTitleY = useSpring(titleY, { stiffness: 60, damping: 20 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-6, 6]);

  const [particles, setParticles] = useState<
    { x: number; y: number; size: number; opacity: number }[]
  >([]);

  useEffect(() => {
    if (safeMode !== "motion") return;

    const arr = Array.from({ length: 60 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 2,
      opacity: Math.random() * 0.35 + 0.15,
    }));

    setParticles(arr);
  }, [safeMode]);

  return (
    <section
      id="SelectedWorlds"
      ref={ref}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      className="relative min-h-screen w-full bg-[#0e0e0e] flex flex-col items-center justify-center px-6 py-32 overflow-hidden"
    >
      {safeMode === "motion" &&
        particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              top: p.y,
              left: p.x,
              backgroundColor: `rgba(120,255,255,${p.opacity})`,
            }}
            animate={{
              y: [p.y, p.y - 30, p.y],
              opacity: [p.opacity, 0.05, p.opacity],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      {safeMode === "experimental" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: EXPERIMENTAL_OVERLAY_BG }}
        />
      )}

      {safeMode === "design" && (
        <>
          <div
            className="absolute top-24 left-24 w-[220px] h-[220px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(120,255,255,0.18), rgba(120,255,255,0.04) 60%, transparent 100%)",
            }}
          />
          <div
            className="absolute bottom-24 right-32 w-[320px] h-[320px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(120,255,255,0.14), rgba(120,255,255,0.03) 65%, transparent 100%)",
            }}
          />
        </>
      )}

      <motion.h2
        style={{ y: springTitleY, opacity: titleOpacity }}
        className={`text-4xl md:text-5xl text-white text-center mb-32 tracking-tight ${
          safeMode === "experimental" ? decorative.className : serif.className
        }`}
      >
        Selected Worlds
      </motion.h2>

      <div className="w-full max-w-6xl flex flex-col gap-32 items-center">
        {worlds.map((world, i) => {
          const startX = world.side === "left" ? -200 : 200;
          const x = useTransform(scrollYProgress, [0 + i * 0.05, 1], [startX, 0]);
          const y = useTransform(scrollYProgress, [0 + i * 0.05, 1], [50, 0]);
          const opacity = useTransform(
            scrollYProgress,
            [0 + i * 0.05, 0.5 + i * 0.15],
            [0, 1]
          );
          const scale = useTransform(
            scrollYProgress,
            [0 + i * 0.05, 0.5 + i * 0.15],
            [0.9, 1]
          );

          return (
            <Link key={world.href} href={world.href}>
              <motion.div
                style={{ x, y, opacity, scale }}
                className="group cursor-pointer text-center relative z-10"
              >
                <motion.div
                  style={{ rotateX, rotateY }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  className="relative inline-block px-6 py-4"
                >
                  <span
                    className="absolute -left-6 top-1/2 -translate-y-1/2 h-6 w-px"
                    style={{
                      background:
                        safeMode === "design"
                          ? "rgba(255,255,255,0.4)"
                          : "rgba(120,255,255,0.6)",
                    }}
                  />

                  <h3
                    className={`text-3xl md:text-4xl text-white ${
                      safeMode === "experimental"
                        ? decorative.className
                        : serif.className
                    }`}
                  >
                    {world.title}
                  </h3>

                  <p className="mt-2 text-sm uppercase tracking-[0.3em] text-neutral-400">
                    {world.subtitle}
                  </p>

                  <motion.div
                    className="absolute left-1/2 bottom-0 -translate-x-1/2 h-[2px]"
                    style={{
                      background:
                        safeMode === "design"
                          ? "rgba(255,255,255,0.4)"
                          : "rgba(120,255,255,0.5)",
                    }}
                    whileHover={{ width: "80%" }}
                    initial={{ width: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </motion.div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
