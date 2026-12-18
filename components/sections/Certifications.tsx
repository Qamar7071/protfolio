"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, ChevronDown, ExternalLink, ShieldCheck, Trophy, X } from "lucide-react";

import { CERTIFICATES } from "@/lib/constants";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import BrandLogo from "@/components/ui/BrandLogo";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";

type Certificate = (typeof CERTIFICATES)[number];

const verifiable = (c: Certificate) => Boolean(c.verifyUrl) && c.verifyUrl !== "#";
const VERIFIED = CERTIFICATES.filter(verifiable);
const OTHERS = CERTIFICATES.filter((c) => !verifiable(c));
const FIRST = 6;

/* Try the given image, then the same name with other extensions */
function useImageCandidates(path: string) {
  const dot = path.lastIndexOf(".");
  const base = dot > 0 ? path.slice(0, dot) : path;
  const list = path ? Array.from(new Set([path, `${base}.webp`, `${base}.png`, `${base}.jpg`])) : [];
  const [idx, setIdx] = useState(0);
  useEffect(() => setIdx(0), [path]);
  return { src: list[idx] ?? "", failed: idx >= list.length, next: () => setIdx((i) => i + 1) };
}

/* -------------------------------------------------------------------------- */
/*  CERTIFICATIONS — verified Coursera certificates, then courses & awards    */
/* -------------------------------------------------------------------------- */
export default function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [showAll, setShowAll] = useState(false);
  const close = useCallback(() => setSelected(null), []);
  const visible = showAll ? VERIFIED : VERIFIED.slice(0, FIRST);

  return (
    <section id="certifications" className="section">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Certificates"
          title={`${VERIFIED.length} verified`}
          highlight="certificates"
          description="Every Coursera certificate below has a public verification link you can check yourself."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 0.05}>
              <CertCard cert={c} onView={() => setSelected(c)} />
            </Reveal>
          ))}
        </ul>

        {VERIFIED.length > FIRST && (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => setShowAll((s) => !s)} className="btn-secondary">
              {showAll ? "Show fewer" : `Show all ${VERIFIED.length} certificates`}
              <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* other courses and awards */}
        <Reveal className="card mt-14 p-2 sm:p-3">
          <h3 className="px-3 pt-3 pb-2 text-sm font-semibold text-muted">Other courses & school awards</h3>
          <ul className="divide-y divide-line">
            {OTHERS.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setSelected(c)}
                  className="group flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left hover:bg-subtle transition-colors"
                >
                  <Thumb cert={c} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-fg">{c.title}</span>
                    <span className="block text-sm text-muted">
                      {c.provider}
                      {c.date ? ` · ${c.date}` : ""}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <CertificateModal cert={selected} onClose={close} />
    </section>
  );
}

function CertCard({ cert, onView }: { cert: Certificate; onView: () => void }) {
  const img = useImageCandidates(cert.image);
  return (
    <article className="group card card-hover h-full overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={onView}
        aria-label={`View certificate: ${cert.title}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-subtle"
      >
        {!img.failed && (
          <img
            src={img.src}
            alt=""
            loading="lazy"
            onError={img.next}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
          Verified
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white ring-1 ring-line">
            <BrandLogo name={cert.provider} size={18} square />
          </span>
          <span className="text-sm text-muted">{cert.provider}</span>
        </div>
        <h3 className="mt-3 font-semibold leading-snug text-fg">{cert.title}</h3>
        <p className="mt-1 text-xs text-muted">Issued {cert.date}</p>
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-4 inline-flex items-center gap-1 self-start text-sm font-medium text-brand hover:underline"
        >
          Verify on Coursera
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function Thumb({ cert }: { cert: Certificate }) {
  const img = useImageCandidates(cert.image);
  const Icon = cert.kind === "award" ? Trophy : Award;
  return (
    <span className="relative grid h-12 w-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-subtle text-muted">
      {img.failed ? (
        <Icon className="h-5 w-5" aria-hidden="true" />
      ) : (
        <img src={img.src} alt="" loading="lazy" onError={img.next} className="h-full w-full object-cover" />
      )}
    </span>
  );
}

function CertificateModal({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  const pdfUrl = cert && "pdfUrl" in cert ? cert.pdfUrl : undefined;
  const img = useImageCandidates(cert?.image ?? "");

  useEffect(() => {
    if (!cert) return;
    lockScroll();
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onEsc);
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl border border-line bg-surface shadow-2xl"
          >
            <div className="relative min-h-[10rem] bg-subtle">
              {cert.image && !img.failed ? (
                <img src={img.src} alt={cert.title} className="h-auto w-full" onError={img.next} />
              ) : (
                <div className="grid aspect-[4/3] place-items-center text-muted">
                  <Award className="h-16 w-16" aria-hidden="true" />
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-surface/90 text-fg ring-1 ring-line backdrop-blur"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm">
                <span className="font-semibold text-brand">{cert.provider}</span>
                <span className="text-muted"> · {cert.platform}</span>
              </p>
              <h2 id="cert-title" className="mt-1 text-2xl font-semibold tracking-tight text-fg">
                {cert.title}
              </h2>
              {cert.date && <p className="mt-1 text-sm text-muted">Issued {cert.date}</p>}
              <ul className="mt-4 flex flex-wrap gap-2">
                {cert.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              {(verifiable(cert) || pdfUrl) && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
                  {verifiable(cert) && (
                    <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Verify on Coursera
                    </a>
                  )}
                  {pdfUrl && (
                    <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                      Open PDF
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
