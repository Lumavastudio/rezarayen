"use client";

import { useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useMode } from "../context/ModeContext";
import { useRouter } from "next/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const { mode, setMode } = useMode();
  const router = useRouter();

  // Fade header slightly on scroll
  const headerOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.95]);

  // Change mode
  const handleModeClick = (targetMode: "motion" | "experimental" | "design") => {
    if (mode !== targetMode) setMode(targetMode);
    setOpen(false);
  };

  const linkBase = "relative z-10 px-6 py-3 transition-all duration-300 hover:text-white hover:opacity-90";

  return (
    <>
      {/* Header */}
      <motion.header
        style={{ opacity: headerOpacity }}
        className="fixed top-0 left-0 w-full z-50 px-6 py-4"
      >
        {/* Glass background */}
        <motion.div className="absolute inset-0 backdrop-blur-md bg-black/30 pointer-events-none" />

        <div className="relative flex items-center justify-between">
          {/* Logo → scroll to top */}
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setOpen(false);
            }}
            className={`${linkBase} text-sm tracking-widest uppercase text-white font-semibold`}
          >
            Reza Rayen
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-4 text-xs tracking-widest uppercase text-white/70">
            <button onClick={() => handleModeClick("motion")} className={linkBase}>
              Motion
            </button>
            <button onClick={() => handleModeClick("experimental")} className={linkBase}>
              Experimental
            </button>
            <button onClick={() => handleModeClick("design")} className={linkBase}>
              Design
            </button>
            <button
              onClick={() => {
                router.push("/about");
                setOpen(false);
              }}
              className={linkBase}
            >
              About
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-[5px] relative z-10 p-2"
          >
            <span className="w-5 h-px bg-white/80" />
            <span className="w-5 h-px bg-white/80" />
            <span className="w-5 h-px bg-white/80" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-lg md:hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-8 text-sm tracking-widest uppercase text-white/80">
              <button onClick={() => handleModeClick("motion")} className="px-6 py-3">
                Motion
              </button>
              <button onClick={() => handleModeClick("experimental")} className="px-6 py-3">
                Experimental
              </button>
              <button onClick={() => handleModeClick("design")} className="px-6 py-3">
                Design
              </button>
              <button
                onClick={() => {
                  router.push("/about");
                  setOpen(false);
                }}
                className="px-6 py-3"
              >
                About
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
