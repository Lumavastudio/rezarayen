"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { DM_Serif_Display, Cinzel_Decorative } from "next/font/google";
import { useMode } from "../context/ModeContext";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const experimentalFont = Cinzel_Decorative({ subsets: ["latin"], weight: ["700"] });

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  dx: number;
  dy: number;
}

const textPalettes = {
  motion: ["#E8FFFF", "#B9F4F1", "#7DEAE3"],
  experimental: ["#FFE3F3", "#FF9AD5", "#FF6FB1"],
  design: ["#FFFFFF", "#F0F0FF", "#FFD4A1"],
};

export default function Hero() {
  const { mode } = useMode();
  const [particles, setParticles] = useState<Particle[]>([]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  const textX = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const textY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const arr: Particle[] = [...Array(50)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 3 + Math.random() * 5,
      opacity: 0.15 + Math.random() * 0.35,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
    }));

    setParticles(arr);
  }, []);

  useEffect(() => {
    if (mode !== "motion") return;

    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((p) => {
          let nx = p.x + p.dx;
          let ny = p.y + p.dy;

          if (nx < 0 || nx > window.innerWidth) p.dx *= -1;
          if (ny < 0 || ny > window.innerHeight) p.dy *= -1;

          return { ...p, x: nx, y: ny };
        })
      );
    }, 16);

    return () => clearInterval(interval);
  }, [mode]);

  const safeMode: "motion" | "experimental" | "design" =
    mode === "motion" || mode === "experimental" || mode === "design"
      ? mode
      : "design"; // ✅ پیش‌فرض design

  const palette =
    safeMode === "motion"
      ? textPalettes.motion
      : safeMode === "experimental"
      ? textPalettes.experimental
      : textPalettes.design;

  const scrollToWorlds = () => {
    const el = document.getElementById("selected-worlds");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-[#0e0e0e] flex items-center justify-center"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <AnimatePresence>
        {safeMode === "motion" && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {particles.map((p, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  top: p.y,
                  left: p.x,
                  backgroundColor: `rgba(120,255,255,${p.opacity})`,
                }}
              />
            ))}
          </motion.div>
        )}

        {safeMode === "experimental" && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ backgroundColor: "rgba(255,80,180,0.08)" }}
          />
        )}

        {safeMode === "design" && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 220,
                height: 220,
                top: "22%",
                left: "28%",
                backgroundColor: "rgba(180,240,255,0.1)",
                boxShadow: "0 0 80px rgba(180,240,255,0.15)",
              }}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ rotateX, rotateY }}
        className="absolute z-10 w-[520px] h-[520px] rounded-full"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(0,255,240,0.35), rgba(13,120,120,0.35) 40%, rgba(6,40,40,0.9) 70%)",
            boxShadow:
              "0 0 140px rgba(0,255,240,0.35), inset 0 0 90px rgba(255,255,255,0.06)",
          }}
        />
      </motion.div>

      <motion.div
        style={{
          rotateX,
          rotateY,
          x: textX,
          y: textY,
          perspective: 1000,
          transformStyle: "preserve-3d",
        }}
        className={`relative z-20 text-center px-6 ${
          safeMode === "experimental"
            ? experimentalFont.className
            : serif.className
        }`}
      >
        {["Constructing", "Experiences through", "Motion, Sound, and Form"].map((line, i) => (
          <motion.h1
            key={i}
            animate={{
              opacity: 1,
              filter: "blur(0px)",
              transform: `translateZ(${safeMode === "design" ? i * 30 : i * 60}px)`,
            }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              color: palette[i % palette.length],
              textShadow:
                safeMode === "motion"
                  ? "0 0 20px rgba(120,255,255,0.25)"
                  : safeMode === "experimental"
                  ? "0 0 25px rgba(255,120,200,0.35)"
                  : undefined,
            }}
            className="text-[2.8rem] md:text-[4rem] leading-tight"
          >
            {line}
          </motion.h1>
        ))}

        <motion.p
          className="mt-8 text-sm tracking-[0.3em] uppercase text-neutral-400"
          animate={{ opacity: 1 }}
        >
          Visual Direction · Motion · Sound · hands-on practice
        </motion.p>

        {/* ✅ دکمه Explore Worlds → با محدوده کلیک کامل و مستطیل نامحسوس */}
        <motion.button
          onClick={scrollToWorlds}
          whileHover={{ y: -2, opacity: 1 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 px-8 py-4 bg-white/10 rounded-lg text-white/90 uppercase tracking-widest text-sm md:text-base transition-all hover:bg-white/15"
        >
          Explore Worlds →
        </motion.button>
      </motion.div>
    </section>
  );
}
