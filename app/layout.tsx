import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Megapack Maestro de Ventas & Negocios | 6 Infoproductos PDF",
  description:
    "Descarga el Megapack con 6 infoproductos PDF sobre ventas, cierre por WhatsApp y estrategia de negocios. Oferta de lanzamiento: solo $5 USD / $15.000 COP.",
  keywords: [
    "ventas",
    "cierre de ventas",
    "WhatsApp",
    "negocios",
    "infoproductos",
    "PDF",
    "megapack",
    "libros de ventas",
  ],
  openGraph: {
    title: "Megapack Maestro de Ventas & Negocios",
    description:
      "6 Infoproductos PDF por solo $5 USD. Técnicas de cierre, ventas por WhatsApp y más.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
        />
      </head>
      <body className="bg-deep text-gray-200 antialiased">
        {children}
      </body>
    </html>
  );
}
