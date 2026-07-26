"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCTA = () => {
    {/* CONECTAR: Reemplazar por URL de Wompi o enlace de WhatsApp */}
    window.open("https://wa.me/573157870130?text=Hola%2C+quiero+el+Megapack+de+Ventas", "_blank");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 150 }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        >
          <div className="bg-deep/95 backdrop-blur-xl border-t border-neon-green/20 p-3">
            <button
              onClick={handleCTA}
              className="btn-primary w-full !py-3.5 text-sm animate-pulse-neon flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              ¡DESCARGAR AHORA! · $5 USD
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
