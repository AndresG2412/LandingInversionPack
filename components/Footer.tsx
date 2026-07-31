"use client";

import { motion } from "framer-motion";
import { ShoppingCart, ShieldCheck, Zap, Heart, ArrowRight, MessageCircle } from "lucide-react";
import PaymentBadges from "./PaymentBadges";

export default function Footer() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/573157870130?text=Hola%2C+quiero+el+Megapack+de+Ventas", "_blank");
  };

  return (
    <footer className="relative pt-20 sm:pt-28 pb-10 overflow-hidden">
      {/* Top line glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />

      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] sm:w-[600px] sm:h-[300px] rounded-full bg-neon-green/[0.04] blur-[50px] sm:blur-[100px]" />
      </div>

      <div className="section-container relative z-10 !pb-10">
        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            El Momento de <span className="text-gradient-green">Actuar</span> es Ahora
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-8 leading-relaxed">
            Cada día que pasa sin dominar estas habilidades es un día de ventas perdidas. No dejes que tu
            competencia te gane la partida.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://checkout.wompi.co/l/Ha2K0I"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg !px-12 !py-5 animate-pulse-neon inline-flex items-center gap-2 w-full sm:w-auto"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <ShoppingCart className="w-5 h-5" />
              Comprar Ahora
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.button
              onClick={handleWhatsApp}
              className="btn-whatsapp text-lg !px-12 !py-5 inline-flex items-center gap-2 w-full sm:w-auto"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </motion.button>
          </div>

          {/* Subtext */}
          <p className="text-gray-500 text-xs mt-4 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-neon-green" />
            Acceso instantáneo · Garantía de 7 días · Pago seguro
          </p>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-10"
        >
          <PaymentBadges />
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 rounded-md bg-gradient-to-br from-neon-cyan to-neon-green opacity-60 blur-sm" />
              <div className="relative w-full h-full rounded-md bg-deep border border-neon-cyan/30 flex items-center justify-center">
                <span className="text-neon-cyan font-bold text-[10px]">M</span>
              </div>
            </div>
            <span className="text-xs text-gray-600">
              Megapack Maestro de Ventas & Negocios
            </span>
          </div>

          <p className="text-xs text-gray-700">
            &copy; {new Date().getFullYear()} Todos los derechos reservados.
          </p>

          <p className="text-xs text-gray-800 flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-red-500" /> para vendedores que quieren ganar.
          </p>
        </div>
      </div>
    </footer>
  );
}
