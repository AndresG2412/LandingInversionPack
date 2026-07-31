"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";

interface UseTiltOptions {
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  speed?: number;
}

export function useTilt<T extends HTMLElement>(options: UseTiltOptions = {}) {
  const { maxTilt = 10, perspective = 1000, scale = 1.03, speed = 500 } = options;
  const ref = useRef<T>(null);
  const [supportsHover, setSupportsHover] = useState(false);

  useEffect(() => {
    setSupportsHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);
  const s = useSpring(scale, springConfig);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (!supportsHover) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const px = (e.clientX - rect.left) / w - 0.5;
    const py = (e.clientY - rect.top) / h - 0.5;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    if (!supportsHover) return;
    x.set(0);
    y.set(0);
  }

  const style = supportsHover
    ? { rotateX, rotateY, transformPerspective: perspective, scale: s }
    : {};

  return { ref, style, handleMouseMove, handleMouseLeave };
}
