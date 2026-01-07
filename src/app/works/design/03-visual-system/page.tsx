"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
});

export default function DesignProject03() {
  return (
    <section
      className={`relative min-h-screen w-full bg-[#0e0e0e] px-6 md:px-12 flex flex-col items-center ${serif.className}`}
    >
      {/* ---------- HEADER ---------- */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-start">
        <Link href="/works/design">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-sm md:text-base uppercase tracking-widest cursor-pointer hover:text-green-400"
          >
            &larr; Back
          </motion.h2>
        </Link>
      </header>

      {/* ---------- MAIN ---------- */}
      <div className="flex-1 w-full pt-32 pb-32 md:pt-40 md:pb-40 flex flex-col items-center">

        {/* ---------- HERO ---------- */}
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl text-white font-bold tracking-tight text-center max-w-4xl"
        >
          Visual System
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-sm uppercase tracking-[0.35em] text-neutral-400 text-center"
        >
          Consistency as identity
        </motion.p>

        {/* ---------- HERO VIDEO ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="mt-20 w-full max-w-5xl h-[600px] rounded-2xl overflow-hidden border border-white/10 relative"
        >
          <video
            src="/design/visual-system-01.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[url('/noise.png')]" />
        </motion.div>

        {/* ---------- STATEMENT ---------- */}
        <div className="mt-32 max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-neutral-300 text-base leading-relaxed"
          >
            Identity is not variation.
            <br />
            It is repetition with intention.
            <br />
            The system carries meaning.
          </motion.p>
        </div>

        {/* ---------- CONTENT ---------- */}
        <div className="mt-40 w-full max-w-4xl flex flex-col gap-28">

          {/* System Thinking */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl text-white mb-6">
              System Thinking
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-3xl">
              A visual identity does not begin with a logo.
              It begins with rules.
              Proportion, spacing, and repetition define the system before any
              expressive element appears.
            </p>
          </motion.div>

          {/* Rules & Constraints */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="text-2xl text-white mb-6">
              Rules & Constraints
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-3xl">
              Constraints are not limitations.
              They establish clarity.
              Every element responds to predefined relationships rather than
              intuition or decoration.
            </p>
          </motion.div>

          {/* Repetition */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl text-white mb-6">
              Repetition & Trust
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-3xl">
              Repetition builds recognition.
              Recognition builds trust.
              The system repeats itself — not to impress, but to remain legible
              over time.
            </p>
          </motion.div>

          {/* Identity */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-2xl text-white mb-6">
              Identity Without Performance
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-3xl">
              This identity avoids self-promotion.
              It does not seek attention.
              Its strength lies in being reliable, quiet, and structurally present.
            </p>
          </motion.div>

        </div>
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-center">
        <Link href="/works/design">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-green-400"
          >
            Back to Design
          </motion.span>
        </Link>
      </footer>
    </section>
  );
}
