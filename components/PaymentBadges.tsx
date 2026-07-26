"use client";

import { ShieldCheck, Lock, Smartphone } from "lucide-react";

const trustBadges = [
  {
    icon: ShieldCheck,
    label: "Garantía de Satisfacción",
    sublabel: "7 Días · 100% Devolución",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
    border: "border-neon-green/30",
    glow: "shadow-neon-green/20",
  },
  {
    icon: Lock,
    label: "Pago 100% Seguro",
    sublabel: "Encriptado SSL 256-bit",
    color: "text-neon-cyan",
    bg: "bg-neon-cyan/10",
    border: "border-neon-cyan/30",
    glow: "shadow-neon-cyan/20",
  },
  {
    icon: Smartphone,
    label: "Nequi / Bancolombia",
    sublabel: "Pago fácil y rápido",
    color: "text-white",
    bg: "bg-white/5",
    border: "border-white/15",
    glow: "shadow-white/5",
  },
];

export default function PaymentBadges() {
  return (
    <div className="flex flex-wrap items-stretch justify-center gap-4 md:gap-6">
      {trustBadges.map((badge) => (
        <div
          key={badge.label}
          className={`flex items-center gap-4 ${badge.bg} border ${badge.border} rounded-2xl px-5 py-4 sm:px-6 sm:py-5 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg ${badge.glow} min-w-[200px]`}
        >
          <div
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${badge.bg} border ${badge.border} flex items-center justify-center flex-shrink-0`}
          >
            <badge.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${badge.color}`} />
          </div>
          <div className="flex flex-col">
            <span className={`text-sm sm:text-base font-bold ${badge.color}`}>
              {badge.label}
            </span>
            <span className="text-xs text-gray-500 mt-0.5">{badge.sublabel}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
