"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles, ShieldCheck, ShoppingCart, MessageCircle } from "lucide-react";

export default function ValueComparison() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/573157870130?text=Hola%2C+quiero+el+Megapack+de+Ventas", "_blank");
  };

  const individualBooks = [
    "¡Cállese y Venda!",
    "100 Consejos para Vender Más",
    "Cierra Ventas por WhatsApp",
    "Vender en Internet",
    "El Arte de Cerrar",
    "La Regla de Oro",
  ];

  return (
    <section id="oferta" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/20 text-neon-green text-xs font-semibold uppercase tracking-widest mb-4">
            Oferta de Lanzamiento
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            Una <span className="text-gradient-green">Oportunidad</span> Única
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          {/* Before Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card-dark p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-red-500/40 via-red-500/20 to-transparent" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <X className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Precio Normal</p>
                <p className="text-gray-300 text-sm">Por separado</p>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {individualBooks.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm text-gray-500">
                  <X className="w-4 h-4 text-red-500/50 flex-shrink-0" />
                  <span className="line-through decoration-red-500/30">{b}: $15 USD c/u</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/[0.06] pt-5">
              <p className="text-gray-500 text-xs mb-1">Valor total por separado:</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-red-400/60 line-through decoration-red-500/30">
                $90 USD
              </p>
            </div>
          </motion.div>

          {/* After Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-dark p-6 sm:p-8 relative overflow-hidden gradient-border"
          >
            {/* Glow */}
            <div className="absolute -inset-1 bg-neon-green/5 blur-xl rounded-2xl -z-10" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-neon-green" />
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Hoy - Lanzamiento</p>
                <p className="text-neon-green text-sm font-semibold">Pack completo</p>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {individualBooks.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-neon-green flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </div>

            <div className="border-t border-neon-green/20 pt-5">
              <p className="text-gray-400 text-xs mb-1">Precio de lanzamiento:</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-extrabold text-neon-green">$5 USD</span>
                <span className="text-gray-500 text-sm">o $15.000 COP</span>
              </div>
              <p className="text-neon-cyan/60 text-xs mt-2 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Pago 100% seguro · Entrega inmediata
              </p>
            </div>

            <div className="space-y-3 mt-6">
              <a
                href="https://checkout.wompi.co/l/Ha2K0I"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full animate-pulse-neon flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Comprar Ahora
              </a>
              <button
                onClick={handleWhatsApp}
                className="btn-whatsapp w-full flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
