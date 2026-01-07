"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });

export default function Design1Page() {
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
            &larr; Design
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
          Reduced Mark
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-sm uppercase tracking-[0.35em] text-neutral-400 text-center"
        >
          A logo as a final decision
        </motion.p>

        {/* ---------- HERO MEDIA (VIDEO) ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="mt-16 w-full max-w-5xl h-[500px] rounded-2xl overflow-hidden border border-white/10"
        >
          <video
            src="/design/reduced-mark-01.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* ---------- CONTENT SECTIONS ---------- */}
        <div className="mt-32 w-full max-w-4xl flex flex-col gap-24">
          {/* Premise */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-4">
              Premise
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              This project approaches the logo not as an expressive gesture,
              but as a point of resolution.
              <br />
              <br />
              The mark does not introduce identity.
              <br />
              It confirms it.
            </p>
          </motion.div>

          {/* Decision Logic */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-4">
              Decision Logic
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Every element exists because its removal would weaken the whole.
              <br />
              <br />
              No movement is decorative.
              <br />
              No form is provisional.
              <br />
              <br />
              The design stops where meaning stabilizes.
            </p>
          </motion.div>

          {/* Reduction */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-4">
              Reduction
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Reduction is not simplification.
              <br />
              It is responsibility.
              <br />
              <br />
              Each subtraction increases pressure
              <br />
              on what remains.
            </p>
          </motion.div>

          {/* Final State */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-2xl text-white font-semibold mb-6">
              Final State
            </h3>

            <div className="w-full h-[420px] rounded-2xl overflow-hidden border border-white/10">
              <img
                src="/design/reduced-mark-final.jpg"
                alt="Final Mark"
                className="w-full h-full object-contain bg-[#0e0e0e]"
              />
            </div>
          </motion.div>
        </div>

        {/* ---------- OUTRO ---------- */}
        <p className="mt-40 text-xs uppercase tracking-[0.4em] text-neutral-500 text-center">
          The mark does not ask for attention.
          <br />
          It holds it.
        </p>
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-center gap-12">
        <Link href="/works/design/02-typographic-order">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-green-400"
          >
            Next Project
          </motion.span>
        </Link>
      </footer>
    </section>
  );
}
