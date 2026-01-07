"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
});

export default function CreativePractice() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.2], [40, 0]);

  const lineOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const lineY = useTransform(scrollYProgress, [0.3, 0.6], [30, 0]);

  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.04, 0.12]);

  return (
    <section
      ref={ref}
      className="relative min-h-[160vh] w-full bg-[#0e0e0e] overflow-hidden flex items-center justify-center px-6"
    >
      {/* ---------- BACKGROUND VIDEO / TEXTURE ---------- */}
      <motion.video
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        autoPlay
        loop
        muted
        playsInline
        style={{ opacity: bgOpacity }}
      >
        <source src="/creative-texture.mp4" type="video/mp4" />
      </motion.video>

      {/* ---------- CENTER CONTENT ---------- */}
      <div
        className={`relative z-10 max-w-4xl text-center flex flex-col gap-12 ${serif.className}`}
      >
        {/* Intro */}
        <motion.h1
          style={{ opacity: titleOpacity, y: titleY }}
          className="text-4xl sm:text-5xl md:text-6xl text-white tracking-tight"
        >
          I build.
        </motion.h1>

        {/* Micro narrative */}
        <motion.div
          style={{ opacity: lineOpacity, y: lineY }}
          className="flex flex-col gap-6 text-neutral-300 text-lg sm:text-xl"
        >
          <p>Some ideas need movement.</p>
          <p>Some need resonance.</p>
          <p>Some need weight.</p>
          <p>Some need silence.</p>
        </motion.div>

        {/* Exit line */}
        <motion.p
          style={{ opacity: lineOpacity }}
          className="pt-20 text-sm uppercase tracking-[0.35em] text-neutral-400"
        >
          This is not my portfolio
        </motion.p>

        <motion.p
          style={{ opacity: lineOpacity }}
          className="text-sm uppercase tracking-[0.35em] text-neutral-500"
        >
          It’s my practice
        </motion.p>
      </div>

      {/* ---------- SIDE FRAGMENTS ---------- */}
      <motion.div
        style={{ opacity: lineOpacity }}
        className="absolute left-10 top-1/3 w-32 h-32 rounded-full bg-white/5 blur-2xl"
      />
      <motion.div
        style={{ opacity: lineOpacity }}
        className="absolute right-16 bottom-1/4 w-40 h-40 rounded-full bg-white/5 blur-2xl"
      />

      {/* ---------- VERTICAL CONNECTOR ---------- */}
      <motion.div
        className="absolute left-1/2 bottom-0 w-[1px] h-40 bg-gradient-to-b from-white/30 to-transparent"
        style={{ opacity: lineOpacity }}
      />
    </section>
  );
}
