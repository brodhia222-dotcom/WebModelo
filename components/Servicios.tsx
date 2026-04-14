"use client";

import { motion, type Variants } from "framer-motion";

const services = [
  {
    title: "Primera consulta",
    description: "Una conversación inicial sin compromiso para conocernos, entender qué te trae y ver si podemos trabajar juntos/as.",
    detail: "50 minutos · Virtual",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: "Consulta individual",
    description: "Sesiones 1:1 en un espacio privado y seguro, adaptadas a tus necesidades. Trabajamos desde la [orientación] con [público objetivo].",
    detail: "50 minutos · Frecuencia semanal",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Proceso terapéutico",
    description: "Un acompañamiento continuo y personalizado donde construimos juntos/as las herramientas para la vida que querés vivir.",
    detail: "Seguimiento continuo · Virtual",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 44, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Servicios() {
  return (
    <section id="servicios" className="bg-[#F0F4F8] py-24 px-6 overflow-hidden">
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
            Servicios
          </motion.span>
          <h2
            className="text-3xl md:text-4xl font-normal text-[#0D1B2A] mb-4 leading-snug"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            ¿En qué puedo acompañarte?
          </h2>
          <p className="text-[#4A5F7A] max-w-xl mx-auto leading-relaxed">
            Todos los servicios son 100% virtuales, para que puedas atenderte
            desde donde estés, con la privacidad y comodidad que necesitás.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={cardVariants}
              whileHover={{ y: -7, boxShadow: "0 16px 40px rgba(45,74,122,0.10)" }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="group bg-white rounded-2xl p-7 border border-[#E8EEF7] hover:border-[#2D4A7A]/20 cursor-default transition-colors duration-200"
            >
              <motion.div
                className="text-[#2D4A7A] mb-5 w-fit"
                whileHover={{ scale: 1.15, rotate: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {s.icon}
              </motion.div>
              <h3
                className="text-xl font-normal text-[#0D1B2A] mb-3"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {s.title}
              </h3>
              <p className="text-[#4A5F7A] text-sm leading-relaxed mb-5">{s.description}</p>
              <span className="inline-block text-xs font-medium text-[#2D4A7A] bg-[#E8EEF7] px-3 py-1 rounded-full">
                {s.detail}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-xs text-[#8AA0BA] mt-8"
        >
          Todas las sesiones son 100% virtuales · [Ciudad], Argentina
        </motion.p>
      </div>
    </section>
  );
}
