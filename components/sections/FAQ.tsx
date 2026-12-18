"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import { CERTIFICATES, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import SectionHeader from "@/components/ui/SectionHeader";

const VERIFIED = CERTIFICATES.filter((c) => c.verifyUrl !== "#").length;

const QA = [
  {
    q: "Are you open to jobs or internships?",
    a: "Yes. I'm looking for an entry-level role or an internship in Python, backend or AI engineering, and I also take freelance work.",
  },
  {
    q: "What do you build most?",
    a: "Machine-learning apps and AI agents, from cleaning the data and training the model to a live web app with an API behind it. I also build full-stack websites with owner dashboards.",
  },
  {
    q: "Can I try your projects?",
    a: "Most of them run live on Vercel or Render, with the code on GitHub. Open any project above for its dataset, method and results.",
  },
  {
    q: "How does a freelance project work?",
    a: "Tell me what you need through the form below or on WhatsApp. You get a clear scope and price before any work starts, and I usually reply within 24 hours.",
  },
  {
    q: "Are your certificates real?",
    a: `Yes. Each of the ${VERIFIED} Coursera certificates has a public verification link on its card, so you can check it yourself.`,
  },
  {
    q: "Where are you based?",
    a: `${SITE_CONFIG.location}. I work remotely with clients anywhere.`,
  },
];

/* -------------------------------------------------------------------------- */
/*  FAQ — accordion                                                           */
/* -------------------------------------------------------------------------- */
export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="container-custom">
        <SectionHeader eyebrow="FAQ" title="Questions people" highlight="often ask" />
        <ul className="mx-auto max-w-3xl divide-y divide-line card">
          {QA.map((item, i) => {
            const on = open === i;
            return (
              <li key={item.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left text-base font-medium text-fg"
                  >
                    {item.q}
                    <Plus
                      className={cn("h-5 w-5 shrink-0 text-muted transition-transform duration-300", on && "rotate-45")}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 text-[15px] leading-relaxed text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
