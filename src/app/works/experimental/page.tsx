"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });

const projects = [
  {
    title: "By Hand",
    subtitle: "Material · Touch · Process",
    poetical: "Making begins before intention.\nHands meet resistance.\nForm emerges through contact.",
    media: "/experimental/process-hand-01.mp4",
    href: "/works/experimental/01-by-hand",
  },
  {
    title: "Listening Surface",
    subtitle: "Sound · Rhythm · Presence",
    poetical: "Sound is shaped by space.\nBreath, pause, vibration.\nThe body becomes an instrument.",
    media: "/experimental/listening-surface-01.mp4",
    href: "/works/experimental/02-listening-surfac",
  },
  {
    title: "Constructed Time",
    subtitle: "Music · Repetition · Form",
    poetical: "Structure grows through repetition.\nTime reveals intention.\nForm is built, not performed.",
    media: "/experimental/constructed-time-01.mp4",
    href: "/works/experimental/03-constructed-time",
  },
  {
    title: "Assembled Matter",
    subtitle: "Material · Construction · Intuition",
    poetical: "Structure grows through repetition.\nTime reveals intention.\nForm is built, not performed.",
    media: "/experimental/assembled-matter-01.mp4",
    href: "/works/experimental/04-assembled-matter",
  },
];

export default function ExperimentalPage() {
  return (
    <section
      className={`relative min-h-screen w-full bg-[#0e0e0e] px-6 md:px-12 flex flex-col items-center ${serif.className}`}
    >
      {/* ---------- HEADER ---------- */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-start">
        <Link href="/">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-sm md:text-base uppercase tracking-widest cursor-pointer hover:text-pink-500"
          >
            &larr; Home
          </motion.h2>
        </Link>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <div className="flex-1 w-full pt-32 pb-32 md:pt-40 md:pb-40 flex flex-col items-center">
        {/* ---------- INTRO ---------- */}
        <div className="max-w-4xl text-center mb-32">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(12px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl text-white font-bold tracking-tight"
          >
            Making
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(12px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-sm uppercase tracking-[0.35em] text-neutral-400 leading-relaxed"
          >
            Process before outcome.
            <br />
            Hands, sound, material, repetition.
            <br />
            Not everything is finished.
            <br />
            Everything is intentional.
          </motion.p>
        </div>

        {/* ---------- PROJECTS ---------- */}
        <div className="w-full max-w-5xl flex flex-col gap-32 items-center">
          {projects.map((p, i) => (
            <Link key={p.title} href={p.href} className="w-full flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, filter: "blur(12px)", y: 40 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.2, ease: "easeOut" }}
                whileHover={{
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                className="w-full md:w-[720px] cursor-pointer"
              >
                {/* Media */}
                <div className="relative w-full h-[380px] overflow-hidden rounded-2xl border border-white/10">
                  {p.media.endsWith(".mp4") ? (
                    <video
                      src={p.media}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={p.media}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40" />
                  <div className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[url('/noise.png')]" />

                  <motion.div
                    className="absolute inset-0 bg-black/0"
                    whileHover={{
                      backgroundColor: "rgba(0,0,0,0.25)",
                      transition: { type: "spring", stiffness: 300, damping: 20 },
                    }}
                  />
                </div>

                {/* Text BELOW media */}
                <div className="mt-4 pl-2 text-center">
                  <h3 className="text-2xl md:text-3xl text-white tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.35em] text-neutral-400">
                    {p.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-neutral-400 leading-snug whitespace-pre-line">
                    {p.poetical}
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* ---------- OUTRO ---------- */}
        <p className="mt-40 text-xs uppercase tracking-[0.4em] text-neutral-500 text-center">
          Making is thinking
          <br />
          through material
        </p>
      </div>

      {/* ---------- FOOTER ---------- */}
      <footer className="fixed bottom-0 left-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-md py-6 px-6 md:px-12 flex justify-center gap-12">
        <Link href="/works/commercial">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-pink-500"
          >
            Commercial
          </motion.span>
        </Link>
        <Link href="/works/design">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white uppercase tracking-widest text-sm cursor-pointer hover:text-green-400"
          >
            Design
          </motion.span>
        </Link>
      </footer>
    </section>
  );
}
