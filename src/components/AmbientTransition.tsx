"use client";

import { motion } from "framer-motion";

export default function AmbientTransition() {
  return (
    <section className="relative w-full h-[120vh] overflow-hidden pointer-events-none">
      
      {/* Moving Gradient Layer */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        style={{
          background: `
            radial-gradient(
              circle at 50% 40%,
              rgba(13, 120, 120, 0.25),
              rgba(14, 14, 14, 0.9) 70%
            )
          `,
        }}
      />

      {/* Slow drifting noise / light */}
      <motion.div
        className="absolute inset-0 blur-3xl"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -20, 30, 0],
          opacity: [0.4, 0.6, 0.5],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,255,255,0.08), transparent 60%)",
        }}
      />
    </section>
  );
}
