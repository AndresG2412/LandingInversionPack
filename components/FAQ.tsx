"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, FileText, Shield, Smartphone, CreditCard, Download } from "lucide-react";
import type { ComponentType } from "react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  icon: ComponentType<{ className?: string }>;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "¿Qué incluye exactamente el Megapack?",
    answer:
      "Incluye los 6 libros completos en formato PDF de alta calidad: ¡Cállese y Venda!, 100 Consejos para Vender Más y Mejor, Cierra Ventas por WhatsApp, Cómo Vender tu Producto o Servicio en Internet, El Arte de Cerrar la Venta y La Regla de Oro de los Negocios. En total, son más de 300 páginas de contenido práctico y accionable.",
    icon: FileText,
  },
  {
    id: 2,
    question: "¿Cómo recibo los libros después del pago?",
    answer:
      "Inmediatamente después de confirmar tu pago, recibirás un correo electrónico con el enlace de descarga directa de todos los PDFs. También tendrás acceso a un panel personal donde podrás descargarlos cuando quieras. La entrega es 100% automática e instantánea.",
    icon: Download,
  },
  {
    id: 3,
    question: "¿Qué métodos de pago aceptan? ¿Es seguro?",
    answer:
      "Procesamos los pagos a través de Nequi y transferencia Bancolombia. Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), PSE, Nequi, Efecty y más. Toda la transacción está encriptada con SSL de 256 bits. Tu información financiera nunca se almacena en nuestros servidores.",
    icon: CreditCard,
  },
  {
    id: 4,
    question: "¿Puedo leer los PDFs en mi celular o tablet?",
    answer:
      "Sí, los PDFs son totalmente compatibles con cualquier dispositivo: smartphone (iOS y Android), tablet, laptop o computadora de escritorio. Están optimizados para lectura en pantalla y puedes usar apps gratuitas como Adobe Acrobat Reader, Google Play Books o Apple Books para leerlos cómodamente.",
    icon: Smartphone,
  },
  {
    id: 5,
    question: "¿Tienen garantía o devolución?",
    answer:
      "Sí, ofrecemos una garantía de satisfacción de 7 días. Si después de leer los libros sientes que no te aportaron valor, te devolvemos el 100% de tu dinero sin hacer preguntas. Simplemente escríbenos a nuestro WhatsApp y procesamos el reembolso de inmediato.",
    icon: Shield,
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            ¿Preguntas?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            ¿Tienes <span className="text-gradient-cyan">Dudas</span>?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
            Respuestas rápidas a las preguntas más comunes sobre el Megapack.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`card-dark overflow-hidden transition-all duration-300 ${
                openId === faq.id ? "border-neon-cyan/30 glow-cyan" : ""
              }`}
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center gap-4 p-5 sm:p-6 text-left group"
                aria-expanded={openId === faq.id}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                    openId === faq.id
                      ? "bg-neon-cyan/10 border border-neon-cyan/30"
                      : "bg-white/[0.03] border border-white/[0.06]"
                  }`}
                >
                  <faq.icon
                    className={`w-5 h-5 transition-colors duration-300 ${
                      openId === faq.id ? "text-neon-cyan" : "text-gray-500"
                    }`}
                  />
                </div>
                <span
                  className={`flex-1 text-sm sm:text-base font-semibold transition-colors duration-300 ${
                    openId === faq.id ? "text-white" : "text-gray-300"
                  }`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ${
                    openId === faq.id ? "rotate-180 text-neon-cyan" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                      <div className="pl-14">
                        <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
