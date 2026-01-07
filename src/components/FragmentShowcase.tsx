"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { DM_Serif_Display, Cinzel_Decorative } from "next/font/google";
import { useMode } from "../context/ModeContext";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const experimentalFont = Cinzel_Decorative({ subsets: ["latin"], weight: ["700"] });

const EXPERIMENTAL_OVERLAY_BG = "rgba(255, 80, 180, 0.08)";

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  dx: number;
  dy: number;
}

export default function FragmentShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { mode } = useMode();
  const [particles, setParticles] = useState<Particle[]>([]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const introOpacity = useTransform(scrollYProgress, [0, 0.12], [0, 1]);
  const introY = useTransform(scrollYProgress, [0, 0.12], [28, 0]);

  const frag1Opacity = useTransform(scrollYProgress, [0.18, 0.32], [0, 1]);
  const frag2Opacity = useTransform(scrollYProgress, [0.35, 0.5], [0, 1]);
  const frag3Opacity = useTransform(scrollYProgress, [0.52, 0.65], [0, 1]);

  const frag1X = useTransform(scrollYProgress, [0.18, 0.32], [-120, 0]);
  const frag2X = useTransform(scrollYProgress, [0.35, 0.5], [120, 0]);
  const frag3X = useTransform(scrollYProgress, [0.52, 0.65], [-100, 0]);

  const fontClass = mode === "experimental" ? experimentalFont.className : serif.className;

  useEffect(() => {
    if (mode !== "motion") return;

    const generateParticles = () =>
      [...Array(50)].map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 3 + Math.random() * 5,
        opacity: 0.15 + Math.random() * 0.35,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
      }));

    setParticles(generateParticles());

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

    const handleResize = () => setParticles(generateParticles());
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [mode]);

  return (
    <section
      ref={ref}
      className="relative min-h-[150vh] md:min-h-[170vh] w-full overflow-hidden px-6 flex items-center justify-center bg-[#0e0e0e]"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          className="w-full h-full object-cover opacity-[0.1]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/fragments/fragments-texture.mp4" type="video/mp4" />
        </video>

        {mode === "motion" &&
          particles.map((p, i) => (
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

        {mode === "experimental" && (
          <div
            className="absolute inset-0"
            style={{ backgroundColor: EXPERIMENTAL_OVERLAY_BG }}
          />
        )}

        {mode === "design" && (
          <>
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 200,
                height: 200,
                top: "20%",
                left: "25%",
                backgroundColor: "rgba(180,240,255,0.1)",
                filter: "blur(60px)",
              }}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 150,
                height: 150,
                bottom: "25%",
                right: "20%",
                backgroundColor: "rgba(180,240,255,0.1)",
                filter: "blur(60px)",
              }}
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 120,
                height: 120,
                top: "35%",
                right: "30%",
                backgroundColor: "rgba(180,240,255,0.1)",
                filter: "blur(60px)",
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="absolute rounded-full"
              style={{
                width: 180,
                height: 180,
                top: "10%",
                right: "15%",
                backgroundColor: "rgba(80, 255, 180, 0.15)",
                filter: "blur(50px)",
              }}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 140,
                height: 140,
                bottom: "15%",
                left: "20%",
                backgroundColor: "rgba(0, 180, 255,0.12)",
                filter: "blur(45px)",
              }}
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{
                width: 100,
                height: 100,
                top: "50%",
                left: "40%",
                backgroundColor: "rgba(0, 255, 180,0.1)",
                filter: "blur(40px)",
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        )}
      </div>

      <div
        className={`relative z-10 w-full max-w-6xl flex flex-col items-center gap-24 md:gap-32 ${fontClass}`}
      >
        <motion.h2
          style={{ opacity: introOpacity, y: introY }}
          className="text-3xl sm:text-4xl md:text-5xl text-white tracking-tight text-center"
        >
          Beyond projects.
          <br />
          Moments of making.
        </motion.h2>

        {/* Fragment 01 */}
        <motion.div style={{ opacity: frag1Opacity, x: frag1X }} className="w-full flex justify-start">
          <Link href="/work/motion" className="block w-[80%] md:w-[75%]">
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative h-[300px] md:h-[340px] rounded-xl overflow-hidden cursor-pointer"
            >
              <span className="absolute top-4 left-4 z-20 text-xs tracking-[0.3em] uppercase text-white/70">
                Hand & Motion
              </span>

              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/fragments/fragment1-video.mp4" type="video/mp4" />
              </video>

              <motion.div
                className="absolute inset-0 bg-black/0"
                whileHover={{ backgroundColor: "rgba(0,0,0,0.25)" }}
                transition={{ duration: 0.35 }}
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
            </motion.div>
          </Link>
        </motion.div>

        {/* Fragment 02 */}
        <motion.div style={{ opacity: frag2Opacity, x: frag2X }} className="w-full flex justify-end">
          <Link href="/work/sound" className="block w-[75%] md:w-[65%]">
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative h-[240px] md:h-[260px] rounded-xl overflow-hidden cursor-pointer"
            >
              <span className="absolute top-4 right-4 z-20 text-xs tracking-[0.3em] uppercase text-white/70">
                Sound & Rhythm
              </span>

              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/fragments/fragment2-video.mp4" type="video/mp4" />
              </video>

              <motion.div
                className="absolute inset-0 bg-white/0"
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                transition={{ duration: 0.35 }}
              />
            </motion.div>
          </Link>
        </motion.div>

        {/* Fragment 03 */}
        <motion.div style={{ opacity: frag3Opacity, x: frag3X }} className="w-full flex justify-center">
          <Link href="/work/form" className="block w-[70%] md:w-[55%]">
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative h-[220px] md:h-[240px] rounded-xl overflow-hidden cursor-pointer"
            >
              <span className="absolute top-4 left-1/2 -translate-x-1/2 z-20 text-xs tracking-[0.3em] uppercase text-white/70">
                Mark & Form
              </span>

              <video
                className="absolute inset-0 w-full h-full object-cover opacity-100"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/fragments/fragment3-video.mp4" type="video/mp4" />
              </video>

              <motion.div
                className="absolute inset-0 bg-black/0"
                whileHover={{ backgroundColor: "rgba(0,0,0,0.2)" }}
                transition={{ duration: 0.35 }}
              />
            </motion.div>
          </Link>
        </motion.div>

        {/* Exit */}
        <motion.p
          style={{ opacity: frag3Opacity }}
          className="pt-12 text-sm uppercase tracking-[0.35em] text-center text-neutral-400"
        >
          Evidence of a
          <br />
          wider creative world
        </motion.p>
      </div>
    </section>
  );
}
