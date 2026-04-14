"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const words = [
  { text: "Un",          highlight: false },
  { text: "espacio",     highlight: false },
  { text: "profesional", highlight: true  },
  { text: "para",        highlight: false },
  { text: "tu",          highlight: false },
  { text: "bienestar",   highlight: true  },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobY   = useTransform(scrollYProgress, [0, 1], ["0%",  "28%"]);
  const blobY2  = useTransform(scrollYProgress, [0, 1], ["0%",  "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fadeOut  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D1B2A] pt-16"
    >
      {/* Geometric grid lines decorativas */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Blob 1 — círculo azul grande */}
      <motion.div
        style={{ y: blobY }}
        className="absolute -top-32 -right-32 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-[520px] h-[520px] rounded-full bg-[#2D4A7A] opacity-30 blur-3xl"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Blob 2 — acento claro */}
      <motion.div
        style={{ y: blobY2 }}
        className="absolute -bottom-24 -left-24 pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          className="w-[380px] h-[380px] rounded-full bg-[#4A90C4] opacity-20 blur-3xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </motion.div>

      {/* Blob 3 — pequeño, centro-derecha */}
      <motion.div
        className="absolute top-1/2 right-1/4 pointer-events-none"
        aria-hidden="true"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="w-48 h-48 rounded-full bg-[#5A7AAF] opacity-15 blur-2xl" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: fadeOut }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 bg-[#2D4A7A]/60 border border-[#4A90C4]/30 text-[#7FB3D9] text-xs font-medium px-4 py-1.5 rounded-full mb-10"
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-[#4A90C4] inline-block"
            animate={{ scale: [1, 1.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          MP XXXXX · Psicólogo/a Matriculado/a
        </motion.div>

        {/* Headline word by word */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white leading-tight mb-6"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <span className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 32, clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.09, ease: "easeOut" }}
                className={word.highlight ? "text-[#4A90C4]" : ""}
              >
                {word.text}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease: "easeOut" }}
          className="text-base md:text-lg text-[#8AA0BA] mb-10 max-w-xl mx-auto leading-relaxed tracking-wide"
        >
          Psicólogo/a · [Universidad] · Orientación [Enfoque] · Atención virtual
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.04, backgroundColor: "#5A7AAF" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="bg-[#2D4A7A] text-white font-medium px-8 py-3.5 rounded-full cursor-pointer text-sm border border-[#4A90C4]/40"
          >
            Quiero empezar
          </motion.a>
          <motion.a
            href="#enfoque"
            whileHover={{ scale: 1.04, borderColor: "#4A90C4", color: "white" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="border border-[#5A7AAF]/50 text-[#8AA0BA] font-medium px-8 py-3.5 rounded-full cursor-pointer text-sm"
          >
            Conocé mi enfoque
          </motion.a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-16 flex justify-center"
          aria-hidden="true"
        >
          <motion.div
            className="flex flex-col items-center gap-1.5 text-[#4A5F7A]"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-xs tracking-widest uppercase">scroll</span>
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
              <path d="M1 6 L8 13 L15 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
