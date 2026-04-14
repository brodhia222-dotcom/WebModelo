"use client";

import { motion, type Variants, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Primer contacto",
    description: "Completás el formulario o escribís por el medio que prefieras. Te respondo en menos de 24 horas para coordinar un horario.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Primera consulta",
    description: "Nos encontramos en una sesión inicial de 50 minutos para conocernos, entender qué te trae y ver si podemos trabajar juntos/as.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Tu proceso",
    description: "Definimos juntos/as la frecuencia y modalidad de trabajo. A partir de ahí, construimos un espacio personalizado para vos.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ComoEmpezamos() {
  const lineRef = useRef<SVGLineElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="como-empezamos" className="bg-[#0D1B2A] py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto" ref={sectionRef}>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-widest text-[#4A90C4] uppercase mb-3 block"
          >
            El proceso
          </motion.span>
          <h2
            className="text-3xl md:text-4xl font-normal text-white mb-4 leading-snug"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            ¿Cómo empezamos?
          </h2>
          <p className="text-[#8AA0BA] max-w-xl mx-auto leading-relaxed">
            El primer paso es el más difícil, pero no tenés que darlo solo/a.
            Así funciona el camino para empezar.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-[calc(50%-1px)] top-0 bottom-0 w-px overflow-hidden" aria-hidden="true">
            <motion.div
              className="w-full bg-gradient-to-b from-[#2D4A7A] via-[#4A90C4] to-[#2D4A7A]"
              style={{ height: "100%" }}
              initial={{ scaleY: 0, originY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            />
          </div>

          <motion.div
            className="flex flex-col gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content card */}
                <motion.div
                  whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(74,144,196,0.12)" }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="flex-1 bg-[#1A2F50]/60 border border-[#2D4A7A]/60 rounded-2xl p-7 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div
                      className="text-[#4A90C4]"
                      whileHover={{ scale: 1.2, rotate: -8 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      {step.icon}
                    </motion.div>
                    <span className="text-xs font-semibold text-[#4A90C4] tracking-widest">{step.number}</span>
                  </div>
                  <h3
                    className="text-xl font-normal text-white mb-2"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[#8AA0BA] text-sm leading-relaxed">{step.description}</p>
                </motion.div>

                {/* Center circle */}
                <motion.div
                  className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#2D4A7A] border-2 border-[#4A90C4] text-[#4A90C4] text-lg font-bold flex-shrink-0 relative z-10"
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 + i * 0.18 }}
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {i + 1}
                </motion.div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
