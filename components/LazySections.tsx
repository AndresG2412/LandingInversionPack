"use client";

import React, { Suspense } from "react";

const BookShowcase = React.lazy(() => import("./BookShowcase"));
const DeliverySection = React.lazy(() => import("./DeliverySection"));
const ValueComparison = React.lazy(() => import("./ValueComparison"));
const FAQ = React.lazy(() => import("./FAQ"));
const Footer = React.lazy(() => import("./Footer"));
const FloatingCTA = React.lazy(() => import("./FloatingCTA"));

function SectionFallback() {
  return <div className="min-h-[200px]" />;
}

export default function LazySections() {
  return (
    <Suspense fallback={<SectionFallback />}>
      <BookShowcase />
      <DeliverySection />
      <ValueComparison />
      <FAQ />
      <Footer />
      <FloatingCTA />
    </Suspense>
  );
}
