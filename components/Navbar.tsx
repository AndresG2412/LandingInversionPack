"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, MessageCircle } from "lucide-react";

const NAV_ITEMS = [
  { label: "Los Libros", href: "#libros" },
  { label: "Oferta", href: "#oferta" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open("https://wa.me/573157870130?text=Hola%2C+quiero+el+Megapack+de+Ventas", "_blank");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-deep/90 backdrop-blur-xl border-b border-white/[0.04] shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-green opacity-60 blur-sm group-hover:opacity-100 transition-opacity" />
              <div className="relative w-full h-full rounded-lg bg-deep border border-neon-cyan/30 flex items-center justify-center">
                <span className="text-neon-cyan font-bold text-sm">M</span>
              </div>
            </div>
            <span className="font-bold text-white text-sm sm:text-base tracking-tight">
              MEGAPACK <span className="text-neon-cyan">VENTAS</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-400 hover:text-neon-cyan transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-neon-cyan group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <div className="flex items-center gap-2">
              <a
                href="https://checkout.wompi.co/l/Ha2K0I"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs !py-2 !px-3 xl:text-sm xl:!py-2.5 xl:!px-5 flex items-center gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                Comprar Ahora
              </a>
              <button
                onClick={handleWhatsApp}
                className="btn-whatsapp text-xs !py-2 !px-3 xl:text-sm xl:!py-2.5 xl:!px-5 flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-deep-elevated/95 backdrop-blur-xl border-t border-white/[0.04]"
          >
            <div className="px-4 py-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-gray-400 hover:text-neon-cyan transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="space-y-2 pt-2">
                <a
                  href="https://checkout.wompi.co/l/Ha2K0I"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full !py-3 text-sm flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Comprar Ahora
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    handleWhatsApp();
                  }}
                  className="btn-whatsapp w-full !py-3 text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
