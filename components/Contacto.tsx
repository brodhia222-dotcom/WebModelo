"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState } from "react";

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.2 + i * 0.1, ease: "easeOut" },
  }),
};

export default function Contacto() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  }

  return (
    <section id="contacto" className="relative bg-[#0D1B2A] py-24 px-6 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#2D4A7A] opacity-20 blur-3xl"
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#4A90C4] opacity-10 blur-3xl"
          animate={{ scale: [1, 1.08, 1], x: [0, -15, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-widest text-[#4A90C4] uppercase mb-3 block"
          >
            Contacto
          </motion.span>
          <h2
            className="text-3xl md:text-4xl font-normal text-white mb-4 leading-snug"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            ¿Querés empezar?
          </h2>
          <p className="text-[#8AA0BA] leading-relaxed">
            Completá el formulario y te respondo a la brevedad para coordinar tu primera consulta.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4"
            >
              {[
                { label: "Tu nombre", type: "text", placeholder: "Nombre y Apellido", i: 0 },
                { label: "Tu email", type: "email", placeholder: "ejemplo@email.com", i: 1 },
              ].map(({ label, type, placeholder, i }) => (
                <motion.div
                  key={label}
                  custom={i}
                  variants={fieldVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  <label className="block text-sm text-[#8AA0BA] mb-1.5">{label}</label>
                  <motion.input
                    type={type}
                    placeholder={placeholder}
                    required
                    whileFocus={{ borderColor: "#4A90C4", boxShadow: "0 0 0 3px rgba(74,144,196,0.15)" }}
                    transition={{ duration: 0.2 }}
                    className="w-full bg-[#1A2F50]/60 border border-[#2D4A7A] text-white placeholder-[#4A5F7A] rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200 focus:border-[#4A90C4]"
                  />
                </motion.div>
              ))}

              <motion.div
                custom={2}
                variants={fieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                <label className="block text-sm text-[#8AA0BA] mb-1.5">¿Qué te trae por aquí?</label>
                <motion.textarea
                  placeholder="Contame brevemente qué te gustaría trabajar..."
                  rows={4}
                  whileFocus={{ borderColor: "#4A90C4", boxShadow: "0 0 0 3px rgba(74,144,196,0.15)" }}
                  transition={{ duration: 0.2 }}
                  className="w-full bg-[#1A2F50]/60 border border-[#2D4A7A] text-white placeholder-[#4A5F7A] rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors duration-200 focus:border-[#4A90C4]"
                />
              </motion.div>

              <motion.div
                custom={3}
                variants={fieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, backgroundColor: "#5A7AAF" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="w-full bg-[#2D4A7A] text-white font-medium py-3.5 rounded-full text-sm border border-[#4A90C4]/30 disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <motion.span
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      Enviando...
                    </motion.span>
                  ) : (
                    "Enviar mensaje"
                  )}
                </motion.button>
              </motion.div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="text-center py-12 px-8 bg-[#1A2F50]/60 border border-[#2D4A7A] rounded-2xl backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                className="w-16 h-16 rounded-full bg-[#2D4A7A] border border-[#4A90C4]/50 flex items-center justify-center mx-auto mb-5"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A90C4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </motion.div>
              <h3
                className="text-2xl font-normal text-white mb-3"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                ¡Mensaje enviado!
              </h3>
              <p className="text-[#8AA0BA] text-sm leading-relaxed">
                Gracias por escribir. Te respondo en menos de 24 horas para coordinar tu primera consulta.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
