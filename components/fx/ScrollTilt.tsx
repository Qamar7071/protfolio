"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/* The child starts tipped back in 3D and stands up as it scrolls into view
   (the "product reveal" effect). */
export default function ScrollTilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rotateX = useTransform(p, [0, 1], [reduce ? 0 : 28, 0]);
  const scale = useTransform(p, [0, 1], [reduce ? 1 : 0.9, 1]);
  const y = useTransform(p, [0, 1], [reduce ? 0 : 40, 0]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX, scale, y, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}
