"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });

export default function PhotoPage() {
  return (
    <section className={`relative min-h-screen w-full bg-[#0e0e0e] px-6 md:px-12 flex flex-col items-center ${serif.className}`}>

      {/* ---------- HEADER ---------- */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-start">
        <Link href="/works/commercial">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-sm md:text-base uppercase tracking-widest cursor-pointer hover:text-pink-500"
          >
            &larr; Back
          </motion.h2>
        </Link>
      </header>

      {/* ---------- PROJECT HERO ---------- */}
      <div className="flex-1 w-full pt-32 pb-32 md:pt-40 md:pb-40 flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl text-white font-bold tracking-tight text-center max-w-4xl"
        >
          Editorial Pulse
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-sm uppercase tracking-[0.35em] text-neutral-400 text-center"
        >
          Editing · Direction · Visual Judgment
        </motion.p>

        {/* ---------- MEDIA ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="mt-16 w-full max-w-5xl h-[500px] rounded-2xl overflow-hidden border border-white/10"
        >
          <video
            src="/commercial/motion3.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-2xl"
          />
        </motion.div>

        {/* ---------- PROJECT TIMELINE / EVOLUTION ---------- */}
        <div className="mt-32 w-full max-w-4xl flex flex-col gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-4">Premise</h3>
            <p className="text-neutral-400 text-sm">
              Stillness is not absence.
It is a deliberate editorial decision.

This project explores how restraint and timing can guide attention without relying on visible motion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-4">Approach</h3>
            <p className="text-neutral-400 text-sm">
              Shots are allowed to hold.
Movement is introduced only when it serves focus or hierarchy.

The edit prioritizes space, pause, and visual breathing over rhythm or tempo.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-4">Outcome</h3>
            <p className="text-neutral-400 text-sm">
              The result is a calm, intentional visual presence.
A piece that feels editorial, composed, and confident — where attention is guided through absence rather than motion.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-center gap-12">
        <Link href="/works/design">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-green-400"
          >
            Design
          </motion.span>
        </Link>
        <Link href="/works/experimental">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-pink-400"
          >
            Experimental
          </motion.span>
        </Link>
        <Link href="/works/commercial">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-pink-500"
          >
            Commercial
          </motion.span>
        </Link>
      </footer>
    </section>
  );
}
