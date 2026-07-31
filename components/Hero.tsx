"use client";

import { motion } from "framer-motion";
import { ShoppingCart, ShieldCheck, Zap, ArrowDown, MessageCircle } from "lucide-react";

export default function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/573157870130?text=Hola%2C+quiero+el+Megapack+de+Ventas", "_blank");
  };

  const benefits = [
    { icon: ShieldCheck, text: "Entrega inmediata en PDF" },
    { icon: Zap, text: "Acceso de por vida" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-neon-cyan/5 blur-[60px] sm:blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-neon-green/5 blur-[60px] sm:blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[800px] sm:h-[800px] rounded-full bg-neon-cyan/[0.02] blur-[80px] sm:blur-[150px]" />
      </div>

      <div className="section-container relative z-10 flex flex-col items-center text-center pt-20">
        {/* Top Hook */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/20 bg-neon-cyan/[0.03] text-neon-cyan text-sm font-medium mb-6"
        >
          <Zap className="w-4 h-4" />
          ¿Cansado de trabajar duro pero sin cerrar ventas reales?
        </motion.p>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-4 max-w-4xl"
        >
          MEGAPACK{" "}
          <span className="text-gradient-cyan">MAESTRO DE VENTAS</span>
          <br />
          <span className="text-white">& NEGOCIOS</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mb-3 leading-relaxed"
        >
          El pack definitivo con <span className="text-white font-semibold">6 infoproductos PDF</span> que
          transformarán tu habilidad para vender, cerrar por WhatsApp y escalar tu negocio.
        </motion.p>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-green/10 border border-neon-green/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span className="text-neon-green text-sm font-semibold">Acceso Instantáneo en PDF</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="https://checkout.wompi.co/l/Ha2K0I"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-lg !px-10 !py-4 animate-pulse-neon w-full sm:w-auto"
          >
            <ShoppingCart className="w-5 h-5" />
            Comprar Ahora
          </a>
          <button
            onClick={handleWhatsApp}
            className="btn-whatsapp text-lg !px-10 !py-4 w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </button>
        </motion.div>

        {/* Benefits Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-8"
        >
          {benefits.map((b) => (
            <div key={b.text} className="flex items-center gap-2 text-sm text-gray-400">
              <b.icon className="w-4 h-4 text-neon-cyan" />
              {b.text}
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs tracking-widest uppercase">Descubre los libros</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
