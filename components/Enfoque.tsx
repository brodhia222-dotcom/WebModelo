"use client";

import { motion, type Variants } from "framer-motion";

const pillars = [
  {
    title: "[Pilar 1]",
    description: "Descripción del primer pilar de la metodología. Explicá en qué consiste este aspecto del enfoque terapéutico de forma clara y accesible.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
  {
    title: "[Pilar 2]",
    description: "Descripción del segundo pilar. Qué herramientas o perspectivas trabaja desde este aspecto del enfoque y cómo beneficia al paciente.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "[Pilar 3]",
    description: "Descripción del tercer pilar. El resultado esperado, los cambios concretos que el paciente puede esperar al trabajar desde este enfoque.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Enfoque() {
  return (
    <section id="enfoque" className="bg-[#FFFFFF] py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-widest text-[#4A90C4] uppercase mb-3 block"
          >
            Mi enfoque
          </motion.span>
          <h2
            className="text-3xl md:text-4xl font-normal text-[#0D1B2A] mb-5 leading-snug"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            ¿Qué es la [Orientación Terapéutica]?
          </h2>
          <p className="text-[#4A5F7A] max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
            [Párrafo introductorio sobre la metodología. Explicá en qué consiste el enfoque
            terapéutico, de dónde viene y por qué elegiste trabajar desde este lugar.
            Sin tecnicismos, en lenguaje cercano y accesible.]
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={cardVariants}
              whileHover={{ y: -7, boxShadow: "0 14px 36px rgba(45,74,122,0.12)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="bg-[#F0F4F8] rounded-2xl p-7 border-l-4 border-l-[#2D4A7A] border border-[#E8EEF7] cursor-default"
            >
              <motion.div
                className="text-[#2D4A7A] mb-4 w-fit"
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.4 }}
              >
                {p.icon}
              </motion.div>
              <h3
                className="text-xl font-normal text-[#0D1B2A] mb-3"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {p.title}
              </h3>
              <p className="text-[#4A5F7A] text-sm leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
