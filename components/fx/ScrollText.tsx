"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { cn } from "@/lib/utils";

/* A statement whose words light up one by one as it scrolls through the
   viewport. Words wrapped in *stars* get the brand gradient. */
export default function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((w, i) => {
        const accent = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            still={reduce}
            className={accent ? "text-gradient" : undefined}
          >
            {clean}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  still,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
  className?: string;
}) {
  // starts at 0.45 so unlit words still meet the 3:1 contrast for large text
  const opacity = useTransform(progress, range, [0.45, 1]);
  return (
    <span className="relative mr-[0.25em] mt-[0.1em]">
      <motion.span style={{ opacity: still ? 1 : opacity }} className={className}>
        {children}
      </motion.span>
    </span>
  );
}
