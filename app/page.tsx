"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BookShowcase from "@/components/BookShowcase";
import ValueComparison from "@/components/ValueComparison";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BookShowcase />
      <ValueComparison />
      <FAQ />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
