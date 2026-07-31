"use client";

import { motion } from "framer-motion";
import { BookOpen, MessageCircle, TrendingUp, Globe, Target, Zap } from "lucide-react";
import type { ComponentType } from "react";
import { useTilt } from "@/hooks/useTilt";
import Image from "next/image";

import Libro1 from "./images/Libro1.webp";
import Libro2 from "./images/Libro2.webp";
import Libro3 from "./images/Libro3.webp";
import Libro4 from "./images/Libro4.webp";
import Libro5 from "./images/Libro5.webp";
import Libro6 from "./images/Libro6.webp";

interface Book {
  id: number;
  title: string;
  subtitle: string;
  benefit: string;
  icon: ComponentType<{ className?: string }>;
  color: string;
  bgGlow: string;
  image: any;
}

const books: Book[] = [
  {
    id: 1,
    title: "¡Cállese y Venda!",
    subtitle: "Técnicas de cierre directo",
    benefit: "Aprende a callar en el momento exacto para que el cliente tome la decisión de compra sin presión.",
    icon: Target,
    color: "from-neon-cyan to-cyan-400",
    bgGlow: "rgba(0, 240, 255, 0.08)",
    image: Libro1,
  },
  {
    id: 2,
    title: "100 Consejos para Vender Más y Mejor",
    subtitle: "Estrategias rápidas",
    benefit: "100 tácticas probadas que puedes aplicar hoy mismo para multiplicar tus resultados de venta.",
    icon: Zap,
    color: "from-yellow-400 to-orange-500",
    bgGlow: "rgba(250, 204, 21, 0.08)",
    image: Libro2,
  },
  {
    id: 3,
    title: "Cierra Ventas por WhatsApp",
    subtitle: "Guía de mensajes persuasivos",
    benefit: "Scripts listos para copiar y pegar que convierten conversaciones de WhatsApp en ventas cerradas.",
    icon: MessageCircle,
    color: "from-green-400 to-emerald-500",
    bgGlow: "rgba(74, 222, 128, 0.08)",
    image: Libro3,
  },
  {
    id: 4,
    title: "Cómo Vender tu Producto o Servicio en Internet",
    subtitle: "Marketing digital",
    benefit: "Domina los canales digitales y crea una máquina de ventas online que trabaje 24/7 por ti.",
    icon: Globe,
    color: "from-blue-400 to-indigo-500",
    bgGlow: "rgba(96, 165, 250, 0.08)",
    image: Libro4,
  },
  {
    id: 5,
    title: "El Arte de Cerrar la Venta",
    subtitle: "Dominio de objeciones",
    benefit: "Convierte cada objeción en una oportunidad con las técnicas maestras de cierre profesional.",
    icon: BookOpen,
    color: "from-purple-400 to-pink-500",
    bgGlow: "rgba(192, 132, 252, 0.08)",
    image: Libro5,
  },
  {
    id: 6,
    title: "La Regla de Oro de los Negocios",
    subtitle: "Crecimiento y escala x10",
    benefit: "El principio fundamental que separa a los negocios estancados de los que crecen exponencialmente.",
    icon: TrendingUp,
    color: "from-neon-green to-emerald-400",
    bgGlow: "rgba(0, 255, 135, 0.08)",
    image: Libro6,
  },
];

export default function BookShowcase() {
  return (
    <section id="libros" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-neon-cyan/[0.03] blur-[60px] sm:blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-neon-green/[0.03] blur-[60px] sm:blur-[120px]" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-4">
            Contenido Exclusivo
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            6 Libros que{" "}
            <span className="text-gradient-cyan">Transformarán</span> tus Ventas
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
            Cada libro está diseñado para atacar un área crítica de tu proceso de ventas, desde el primer
            contacto hasta el cierre y la fidelización.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="flex overflow-x-auto gap-4 sm:gap-6 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible scrollbar-hide snap-x snap-mandatory pb-2 lg:pb-0">
          {books.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BookCard({ book, index }: { book: Book; index: number }) {
  const { ref, style, handleMouseMove, handleMouseLeave } = useTilt<HTMLDivElement>({
    maxTilt: 8,
    scale: 1.02,
    perspective: 800,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      ref={ref}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-default flex-shrink-0 w-[75vw] max-w-[280px] sm:w-[calc(50%-12px)] sm:max-w-[340px] snap-start lg:w-auto lg:max-w-none"
    >
      <div
        className="card-dark p-6 sm:p-7 h-full flex flex-col relative overflow-hidden"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Glow background on hover */}
        <div
          className="absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl -z-10"
          style={{ background: book.bgGlow }}
        />

        {/* Top accent line */}
        <div
          className={`absolute top-0 left-4 right-4 h-[2px] bg-gradient-to-r ${book.color} opacity-30 group-hover:opacity-80 transition-opacity duration-500`}
        />

        {/* Book Image */}
        <div
          className="relative w-full aspect-[3/4] rounded-xl mb-5 overflow-hidden border border-white/[0.06] group-hover:border-white/[0.12] transition-colors duration-500"
          style={{
            background: `linear-gradient(135deg, ${book.bgGlow}, transparent)`,
          }}
        >
          <Image
            src={book.image}
            alt={`Portada de ${book.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Decorative shine */}
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-3xl" />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col" style={{ transform: "translateZ(20px)" }}>
          {/* Tag */}
          <span
            className={`inline-block self-start px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider mb-3 bg-gradient-to-r ${book.color} bg-clip-text text-transparent border`}
            style={{
              borderColor: "currentColor",
              borderWidth: 1,
            }}
          >
            Libro {String(book.id).padStart(2, "0")}
          </span>

          <h3 className="text-white font-bold text-lg sm:text-xl mb-1.5 group-hover:text-neon-cyan transition-colors duration-300">
            {book.title}
          </h3>
          <p className="text-neon-cyan/60 text-xs font-medium mb-3">{book.subtitle}</p>
          <p className="text-gray-500 text-sm leading-relaxed flex-1">{book.benefit}</p>
        </div>
      </div>
    </motion.div>
  );
}
