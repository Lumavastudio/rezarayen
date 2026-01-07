"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { useMode } from "../context/ModeContext";

import Header from "../components/Header";
import Hero from "../components/Hero";
import Statement from "../components/Statement";
import FragmentShowcase from "../components/FragmentShowcase";
import SelectedWorlds from "../components/SelectedWorlds";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const { mode } = useMode();

  // Base scroll-driven background
  const scrollBg = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 1],
    ["#0e0e0e", "#0b1414", "#0d1f1f", "#0e0e0e"]
  );

  // Mode overlay color
  const modeOverlayColor =
    mode === "motion"
      ? "rgba(20, 40, 40, 0.35)"
      : mode === "experimental"
      ? "rgba(40, 20, 40, 0.35)"
      : mode === "design"
      ? "rgba(25, 25, 25, 0.35)"
      : "rgba(0, 0, 0, 0)";

  return (
    <motion.main
      style={{ backgroundColor: scrollBg }}
      className="relative min-h-[420vh] w-full overflow-x-hidden"
    >
      {/* MODE ATMOSPHERE LAYER */}
      <motion.div
        key={mode}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundColor: modeOverlayColor,
        }}
      />

      <Header />

      {/* HERO */}
      <section id="hero" className="relative z-10">
        <Hero />
      </section>

      {/* MOTION */}
      <section id="motion" className="relative z-10">
        <Statement />
      </section>

      {/* EXPERIMENTAL */}
      <section id="experimental" className="relative z-10">
        <FragmentShowcase />
      </section>

      {/* DESIGN / SELECTED WORLDS */}
      <section id="selected-worlds" className="relative z-10">
        <SelectedWorlds />
      </section>
    </motion.main>
  );
}
