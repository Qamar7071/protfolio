"use client";

import { MotionConfig } from "framer-motion";

/* Respect "reduce motion" for every framer animation on the page */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
