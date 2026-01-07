"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Bridge() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Fade / depth effect for Hero (optional)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.2]);
  const heroZ = useTransform(scrollYProgress, [0, 0.6], [0, -80]);
  const heroTransform = useTransform(heroZ, (z) => `translateZ(${z}px)`);

  return (
    <section ref={ref} className="relative w-full h-[10vh] md:h-[5vh]">
      {/* Invisible overlay for Hero fade / depth */}
      <motion.div
        style={{
          opacity: heroOpacity,
          transform: heroTransform,
        }}
        className="absolute w-full h-full pointer-events-none"
      />
    </section>
  );
}
