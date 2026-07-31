"use client";

import { motion } from "framer-motion";
import { HardDrive, Mail, Smartphone, Clock, CheckCircle2, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: CheckCircle2,
    title: "Completas tu compra",
    description: "Realizas el pago seguro por Wompi con tu método preferido.",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
    border: "border-neon-green/20",
  },
  {
    icon: HardDrive,
    title: "Recibes el link de Google Drive",
    description: "Te enviamos el acceso completo a los 6 libros por WhatsApp o al correo que registres.",
    color: "text-neon-cyan",
    bg: "bg-neon-cyan/10",
    border: "border-neon-cyan/20",
  },
  {
    icon: Clock,
    title: "Accedes cuando quieras",
    description: "Los libros quedan disponibles en tu Google Drive para siempre. Léelos desde el celular, tablet o PC.",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
    border: "border-neon-green/20",
  },
];

export default function DeliverySection() {
  return (
    <section id="entrega" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-4">
            Entrega Inmediata
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            ¿Cómo <span className="text-gradient-cyan">Recibes</span> tus Libros?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
            Proceso simple, rápido y seguro. Tienes acceso inmediato después del pago.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card-dark p-6 sm:p-8 flex items-start gap-5"
            >
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-xl ${step.bg} border ${step.border} flex items-center justify-center`}
              >
                <step.icon className={`w-6 h-6 ${step.color}`} />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Paso {i + 1}
                  </span>
                </div>
                <h3 className="text-white font-bold text-lg sm:text-xl mb-1.5">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400"
        >
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-neon-green" />
            <span>Envío por WhatsApp</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-neon-cyan" />
            <span>Envío por correo</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-neon-green" />
            <span>Acceso de por vida</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
