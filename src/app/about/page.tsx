"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { DM_Serif_Display, Cinzel_Decorative } from "next/font/google";
import Link from "next/link";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const experimentalFont = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["700"],
});

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  dx: number;
  dy: number;
}

// 🎯 TITLE COLORS — MOTION MODE ONLY
export const motionTitleColors = ["#E8FFFF", "#B9F4F1", "#7DEAE3"];

export default function AboutPage() {
  const [mode, setMode] = useState<"motion" | "experimental" | "design">(
    "motion"
  );
  const [particles, setParticles] = useState<Particle[]>([]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const textX = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const textY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  const textPalettes = {
    motion: motionTitleColors,
    experimental: ["#FFE3F3", "#FF9AD5", "#FF6FB1"],
    design: ["#FFFFFF", "#F0F0FF", "#FFD4A1"],
  };
  const palette = textPalettes[mode];

  useEffect(() => {
    const arr: Particle[] = [...Array(40)].map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 2 + Math.random() * 6,
      opacity: 0.1 + Math.random() * 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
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

  return (
    <section
      className="relative min-h-screen w-full bg-[#0e0e0e] flex flex-col items-center pt-32 px-6 md:px-12 overflow-y-auto"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 backdrop-blur-md bg-[#0e0e0e]/80 flex justify-between items-center">
        <Link href="/">
          <h2 className="text-white uppercase tracking-widest text-sm cursor-pointer hover:opacity-80 transition">
            Reza Rayen
          </h2>
        </Link>

        <nav className="flex gap-6 text-xs uppercase tracking-widest text-white/70">
          {(["motion", "experimental", "design"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`transition ${
                mode === m ? "text-white" : "hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </nav>
      </header>

      {/* BACKGROUNDS */}
      <AnimatePresence>
        {mode === "motion" && (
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
                  backgroundColor: `rgba(127,234,251,${p.opacity})`,
                }}
              />
            ))}
          </motion.div>
        )}

        {mode === "experimental" && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundColor: "rgba(255,80,180,0.08)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}

        {mode === "design" && (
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

      {/* TITLE */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: textX,
          y: textY,
          perspective: 1000,
          transformStyle: "preserve-3d",
        }}
        className={`relative z-20 text-center max-w-4xl ${
          mode === "experimental"
            ? experimentalFont.className
            : serif.className
        }`}
      >
        <div className="w-36 h-36 mx-auto mb-8 rounded-full overflow-hidden border-2 border-white/20">
          <img
            src="/about/profile.jpg"
            alt="Reza Rayen"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="text-xl md:text-2xl mb-2" style={{ color: palette[0] }}>
          I am
        </h1>
        <h1
          className="text-5xl md:text-6xl mb-2 font-bold"
          style={{ color: palette[1] }}
        >
          Reza Rayen
        </h1>
        <h1
          className="text-3xl md:text-4xl mb-2"
          style={{ color: palette[2] }}
        >
          I work through
Sound, Form & Motion

        </h1>
        <h1 className="text-2xl md:text-3xl mb-8 text-neutral-400">
          Building experiences before they are named
        </h1>
      </motion.div>

      {/* MY JOURNEY */}
      <section className="mt-20 w-full max-w-4xl text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
          How I Work
        </h2>

        <div className="w-full mb-8 rounded-lg overflow-hidden">
          <img
            src="/about/journey-image.jpg"
            alt="My Journey"
            className="w-full h-64 md:h-96 object-cover"
          />
        </div>

        <p className="text-neutral-300 leading-relaxed text-lg">
          I don’t approach creative work as a set of tools or roles.
            <br />
            I approach it as a process of construction.
          </p>

          <p className="text-neutral-300 leading-relaxed text-lg">
            My background moves between motion, sound, design, and making —
            <br />
            not as separate disciplines,
            <br />
            but as different ways of shaping attention, time, and meaning.
          </p>

          <p className="text-neutral-300 leading-relaxed text-lg">
            I’m interested in how things are formed before they are named.
            <br />
            How rhythm emerges from repetition.
            <br />
            How material reacts to touch.
            <br />
            How sound occupies space.
            <br />
            How structure gives freedom instead of limiting it.
          </p>

          <p className="text-neutral-300 leading-relaxed text-lg">
            Some of my work is commercial, precise, and controlled.
            <br />
            Some of it is experimental, unfinished, and exploratory.
            <br />
            Both come from the same place:
            <br />
            an intention to build experiences that feel inevitable rather than decorative.
          </p>

          <p className="text-neutral-300 leading-relaxed text-lg">
            I value process over performance,
            <br />
            clarity over noise,
            <br />
            and decisions that are felt more than explained.
          </p>

          <p className="text-neutral-300 leading-relaxed text-lg">
            This site is not a catalog of projects.
            <br />
            It is a record of how I think, make, and shape ideas —
            <br />
            across different forms, at different scales.
        </p>
      </section>

      {/* CREATIVE DOMAINS */}
      <div className="mt-20 flex flex-col items-center w-full max-w-4xl text-center space-y-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-white">
          Fields of Making
        </h2>
        <ul className="list-disc list-inside text-neutral-300 space-y-2">
          <li>Digital Motion & Visual Storytelling</li>
          <li>Sound, Music & Audio Construction</li>
          <li>Visual Design & Typographic Systems</li>
          <li>Object, Material & Handcrafted Forms</li>
        </ul>
      </div>

      {/* INTRO VIDEO */}
      <div className="mt-20 w-full max-w-4xl mb-48">
        <video
          src="/about/intro-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          className="w-full h-64 md:h-96 object-cover rounded-lg"
        />
      </div>

      {/* FOOTER */}
      <footer className="fixed bottom-0 left-0 w-full z-50 px-6 md:px-12 py-6 backdrop-blur-md bg-[#0e0e0e]/80 flex justify-center gap-8 text-xs uppercase tracking-widest text-white/70 border-t border-white/10">
        {(["motion", "experimental", "design"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`transition ${
              mode === m ? "text-white" : "hover:text-white"
            }`}
          >
            {m}
          </button>
        ))}

        <span className="opacity-30">|</span>

        {/* ✅ LINK FIXED */}
        <Link href="/#SelectedWorlds">
          <span className="hover:text-white transition cursor-pointer">
            Explore Worlds
          </span>
        </Link>
      </footer>
    </section>
  );
}
