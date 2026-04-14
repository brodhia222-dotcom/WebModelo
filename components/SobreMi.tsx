"use client";

import { motion, type Variants } from "framer-motion";

const credentials = [
  "[Universidad]",
  "MP XXXXX",
  "[Orientación]",
  "[Público]",
  "Atención virtual",
];

const pillVariants: Variants = {
  hidden: { opacity: 0, x: -14, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1, x: 0, scale: 1,
    transition: { duration: 0.4, delay: 0.5 + i * 0.08 },
  }),
};

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-[#F0F4F8] py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Foto placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative">
              <motion.div
                className="w-72 h-80 rounded-2xl bg-[#E8EEF7] border border-[#5A7AAF]/20 flex flex-col items-center justify-center overflow-hidden relative"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                aria-label="Foto del profesional (placeholder)"
              >
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/25 to-white/0"
                  style={{ transform: "skewX(-20deg)" }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
                  aria-hidden="true"
                />
                {/* Ícono persona */}
                <svg className="w-16 h-16 text-[#5A7AAF] mb-3 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="text-sm font-medium text-[#5A7AAF] relative z-10">Foto</span>
              </motion.div>
              {/* Bloques decorativos */}
              <motion.div
                className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-[#2D4A7A]/10 -z-10"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.4 }}
                aria-hidden="true"
              />
              <motion.div
                className="absolute -top-3 -left-3 w-16 h-16 rounded-xl bg-[#4A90C4]/15 -z-10"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Texto */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold tracking-widest text-[#4A90C4] uppercase mb-3 block"
            >
              Sobre mí
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-normal text-[#0D1B2A] mb-6 leading-snug"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Hola, soy [Nombre]
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
              className="text-[#4A5F7A] leading-relaxed mb-5 text-base md:text-lg"
            >
              Soy psicólogo/a egresado/a de{" "}
              <strong className="text-[#2D4A7A] font-medium">[Universidad]</strong>.
              Trabajo con [público objetivo] desde un enfoque basado en la{" "}
              <strong className="text-[#2D4A7A] font-medium">[Orientación terapéutica]</strong>,
              acompañándote a construir una vida más plena y significativa.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
              className="text-[#4A5F7A] leading-relaxed mb-8 text-base"
            >
              [Texto personalizado del profesional. Contá brevemente tu historia, qué te llevó
              a dedicarte a la psicología y cuál es tu forma de acompañar a tus pacientes.]
            </motion.p>

            {/* Pills stagger */}
            <div className="flex flex-wrap gap-2" role="list" aria-label="Credenciales">
              {credentials.map((c, i) => (
                <motion.span
                  key={c}
                  role="listitem"
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={pillVariants}
                  whileHover={{ scale: 1.06, backgroundColor: "#2D4A7A", color: "#FFFFFF" }}
                  transition={{ duration: 0.15 }}
                  className="bg-[#E8EEF7] border border-[#5A7AAF]/30 text-[#2D4A7A] text-xs font-medium px-3.5 py-1.5 rounded-full cursor-default"
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
