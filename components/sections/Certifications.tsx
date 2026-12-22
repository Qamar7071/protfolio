"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ExternalLink,
  Maximize2,
  RotateCcw,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";

import { CERTIFICATES } from "@/lib/constants";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import BrandLogo from "@/components/ui/BrandLogo";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

type Certificate = (typeof CERTIFICATES)[number];

const verifiable = (c: Certificate) => Boolean(c.verifyUrl) && c.verifyUrl !== "#";
/* newest first */
const VERIFIED = CERTIFICATES.filter(verifiable).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
const OTHERS = CERTIFICATES.filter((c) => !verifiable(c));
const ISSUERS = Array.from(new Set(VERIFIED.map((c) => c.provider)));
const SKILLS = new Set(VERIFIED.flatMap((c) => [...c.skills]));

/* each issuer gets its own colour on the card (RGB triples) */
const TINT: Record<string, string> = {
  "DeepLearning.AI": "236 72 153",
  IBM: "79 110 255",
  Microsoft: "0 164 239",
  "Vanderbilt University": "207 174 112",
  "University of Michigan": "255 203 5",
  "University of California, Irvine": "56 189 248",
};
const tint = (c: Certificate) => TINT[c.provider] ?? "139 92 246";
const credentialId = (c: Certificate) => c.verifyUrl.split("/").filter(Boolean).pop() ?? "";
const shortIssuer = (p: string) =>
  p.replace("University of California, Irvine", "UC Irvine").replace("University of Michigan", "U. Michigan").replace(" University", "");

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
/*  CERTIFICATIONS — a 3D deck of holographic credential cards that flip to   */
/*  show the real certificate, then a polaroid wall of school awards.         */
/* -------------------------------------------------------------------------- */
export default function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="certifications" className="section relative overflow-hidden">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Credentials"
          title={`${VERIFIED.length} verified`}
          highlight="certificates"
          description="Swipe through the deck, tap a card to flip it and see the real certificate. Every one has a public verification link you can check yourself."
        />

        <Reveal>
          <dl className="mx-auto -mt-4 mb-6 flex max-w-xl justify-center divide-x divide-line rounded-2xl border border-line bg-surface/70 backdrop-blur">
            {[
              [VERIFIED.length, "verified"],
              [ISSUERS.length, "issuers"],
              [SKILLS.size, "skills covered"],
            ].map(([v, l]) => (
              <div key={l} className="flex-1 px-4 py-3 text-center">
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-fg tabular-nums">{v}</dd>
                <dd className="text-xs text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Deck onEnlarge={setSelected} />

      <div className="container-custom">
        <Achievements onOpen={setSelected} />
      </div>

      <CertificateModal cert={selected} onClose={close} />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  The deck                                                                  */
/* -------------------------------------------------------------------------- */
function Deck({ onEnlarge }: { onEnlarge: (c: Certificate) => void }) {
  const [issuer, setIssuer] = useState<string>("All");
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotionSafe();
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const deck = useMemo(() => (issuer === "All" ? VERIFIED : VERIFIED.filter((c) => c.provider === issuer)), [issuer]);
  const n = deck.length;
  const current = deck[Math.min(active, n - 1)];

  const go = useCallback(
    (to: number) => {
      setFlipped(false);
      setActive(((to % n) + n) % n);
    },
    [n],
  );

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  /* swipe / drag */
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    if (drag.current && Math.abs(e.clientX - drag.current.x) > 10) drag.current.moved = true;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
    setTimeout(() => (drag.current = null), 0);
  };
  const wasDrag = () => Boolean(drag.current?.moved);

  return (
    <div className="relative" style={{ ["--acc" as string]: tint(current) } as React.CSSProperties}>
      {/* spotlight in the active issuer's colour */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[min(60rem,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl transition-[background] duration-700 dark:opacity-25"
        style={{ background: "radial-gradient(closest-side, rgb(var(--acc)), transparent)" }}
      />

      {/* issuer filter */}
      <div className="container-custom relative">
        <div
          role="tablist"
          aria-label="Filter certificates by issuer"
          className="-mx-5 px-5 mb-6 flex gap-2 overflow-x-auto no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
        >
          {["All", ...ISSUERS].map((p) => {
            const on = p === issuer;
            const count = p === "All" ? VERIFIED.length : VERIFIED.filter((c) => c.provider === p).length;
            return (
              <button
                key={p}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => {
                  setIssuer(p);
                  setActive(0);
                  setFlipped(false);
                }}
                className={cn(
                  "shrink-0 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  on ? "border-fg bg-fg text-bg" : "border-line bg-surface text-muted hover:text-fg",
                )}
              >
                {p !== "All" && (
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white">
                    <BrandLogo name={p} size={12} square />
                  </span>
                )}
                {shortIssuer(p)}
                <span className={cn("text-xs", on ? "text-bg/70" : "text-muted/80")}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Certificates"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
        className="relative mx-auto grid h-[15.5rem] sm:h-[20rem] lg:h-[22rem] touch-pan-y select-none place-items-center overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-brand/60 rounded-3xl"
        style={{ perspective: "1600px" }}
      >
        {deck.map((c, i) => {
          let off = i - active;
          // wrap so the deck feels endless
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const on = off === 0;
          return (
            <motion.div
              key={c.id}
              initial={false}
              animate={{
                x: `${off * (abs > 1 ? 52 : 60)}%`,
                rotateY: Math.max(-55, Math.min(55, off * -30)),
                scale: 1 - Math.min(abs, 3) * 0.09,
                // side cards sit well behind, so their near (rotated) edge never pokes through the top card
                z: abs === 0 ? 0 : -(170 + abs * 110),
                opacity: abs > 3 ? 0 : abs === 3 ? 0.6 : 1,
              }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 24, mass: 0.9 }}
              className="[grid-area:1/1]"
              style={{ zIndex: 50 - abs, pointerEvents: abs > 3 ? "none" : "auto", transformStyle: "preserve-3d" }}
              aria-hidden={!on}
            >
              <HoloCard
                cert={c}
                on={on}
                flipped={on && flipped}
                onSelect={() => {
                  if (wasDrag()) return;
                  if (on) setFlipped((f) => !f);
                  else go(i);
                }}
                onEnlarge={() => onEnlarge(c)}
                index={i}
                total={n}
                dim={Math.min(abs, 3) * 0.2}
              />
            </motion.div>
          );
        })}
      </div>

      {/* controls */}
      <div className="container-custom relative mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(active - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-fg transition hover:-translate-x-0.5 hover:border-fg/30" aria-label="Previous certificate">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 max-w-[16rem] sm:max-w-sm text-center" aria-live="polite">
          <p className="font-mono text-xs text-muted">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
          <p className="truncate text-sm font-medium text-fg">{current.title}</p>
        </div>
        <button type="button" onClick={() => go(active + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-fg transition hover:translate-x-0.5 hover:border-fg/30" aria-label="Next certificate">
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
        {deck.map((c, i) => (
          <button
            key={c.id}
            type="button"
            tabIndex={-1}
            onClick={() => go(i)}
            className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-6" : "w-1.5 bg-line hover:bg-muted")}
            style={i === active ? { background: "rgb(var(--acc))" } : undefined}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  A holographic credential card. The front is a designed card; the back is  */
/*  the real certificate. Foil and glare follow the pointer on the top card.  */
/* -------------------------------------------------------------------------- */
function HoloCard({
  cert,
  on,
  flipped,
  onSelect,
  onEnlarge,
  index,
  total,
  dim,
}: {
  cert: Certificate;
  on: boolean;
  flipped: boolean;
  onSelect: () => void;
  onEnlarge: () => void;
  index: number;
  total: number;
  dim: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pdfUrl = "pdfUrl" in cert ? cert.pdfUrl : undefined;
  const img = useImageCandidates(on ? cert.image : "");

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !on || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 14}deg`);
    el.style.setProperty("--hover", "1");
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--hover", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("holo relative w-[18.5rem] sm:w-[26rem] lg:w-[29rem] aspect-[1.55]", on && "holo-on")}
      style={{ ["--c" as string]: tint(cert) } as React.CSSProperties}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* FRONT */}
        <div
          className="holo-face absolute inset-0 overflow-hidden rounded-[1.25rem] bg-[#0d0d16] text-white"
          style={{ backfaceVisibility: "hidden", pointerEvents: flipped ? "none" : "auto" }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#0d0d16_0%,#12121e_45%,rgb(var(--c)/0.55)_130%)]" />
          <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgb(255_255_255/0.5)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:linear-gradient(120deg,transparent_30%,#000)]" />
          <div className="holo-foil" />
          <div className="holo-glare" />
          <div aria-hidden="true" className="absolute inset-0 z-[5] bg-black transition-opacity duration-500 pointer-events-none" style={{ opacity: dim }} />

          <div className="relative flex h-full flex-col p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl bg-white shadow-lg">
                  <BrandLogo name={cert.provider} size={22} square />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs sm:text-sm font-semibold">{shortIssuer(cert.provider)}</span>
                  <span className="block truncate text-[10px] sm:text-xs text-white/60">{cert.platform}</span>
                </span>
              </div>
              <span className="holo-seal relative grid h-10 w-10 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-full">
                <ShieldCheck className="relative h-5 w-5 sm:h-6 sm:w-6 text-white drop-shadow" aria-hidden="true" />
              </span>
            </div>

            <p className="mt-auto text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
              Certificate · {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
            </p>
            <h3 className="mt-1 text-base sm:text-2xl font-semibold leading-tight tracking-tight line-clamp-2 text-balance">
              {cert.title}
            </h3>
            <ul className="mt-2 sm:mt-3 hidden sm:flex flex-wrap gap-1.5">
              {cert.skills.slice(0, 3).map((s) => (
                <li key={s} className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[11px] text-white/85 backdrop-blur">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-3 sm:mt-4 flex items-end justify-between gap-3 border-t border-white/10 pt-2.5 sm:pt-3 text-[10px] sm:text-xs">
              <span>
                <span className="block text-white/50">Issued</span>
                <span className="font-medium">{cert.date}</span>
              </span>
              <span className="text-right">
                <span className="block text-white/50">Credential ID</span>
                <span className="font-mono tracking-wider">{credentialId(cert)}</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelect}
            tabIndex={on ? 0 : -1}
            aria-label={on ? `Flip to see the certificate: ${cert.title}` : `Show ${cert.title}`}
            className="absolute inset-0 z-10 cursor-pointer rounded-[1.25rem] outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          />
          {on && (
            <span className="pointer-events-none absolute right-4 top-[3.75rem] sm:right-6 sm:top-[5rem] z-10 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/70 backdrop-blur">
              <RotateCcw className="h-3 w-3" aria-hidden="true" /> Tap to flip
            </span>
          )}
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[1.25rem] border border-line bg-white shadow-2xl"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", pointerEvents: flipped ? "auto" : "none" }}
        >
          {on && cert.image && !img.failed ? (
            <img src={img.src} alt={`Certificate: ${cert.title}`} onError={img.next} className="h-full w-full object-contain" draggable={false} />
          ) : (
            <div className="grid h-full place-items-center text-zinc-400">
              <Award className="h-12 w-12" aria-hidden="true" />
            </div>
          )}
          <button
            type="button"
            onClick={onSelect}
            tabIndex={flipped ? 0 : -1}
            aria-label="Flip back"
            className="absolute inset-0 cursor-pointer"
          />
          <div className="absolute inset-x-2 bottom-2 flex items-center justify-center gap-1.5 sm:gap-2">
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={flipped ? 0 : -1}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-white shadow-lg hover:bg-zinc-800"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Verify
            </a>
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-zinc-900 shadow-lg ring-1 ring-zinc-200 hover:bg-zinc-50"
              >
                PDF
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onEnlarge}
              tabIndex={flipped ? 0 : -1}
              aria-label={`Open ${cert.title} full size`}
              className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-white text-zinc-900 shadow-lg ring-1 ring-zinc-200 hover:bg-zinc-50"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Where it started: school awards and early courses as a polaroid wall      */
/* -------------------------------------------------------------------------- */
const TILTS = [-5, 3, -2, 4, -4, 2, -3];

function Achievements({ onOpen }: { onOpen: (c: Certificate) => void }) {
  return (
    <div className="mt-24 sm:mt-32">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Where it started</p>
          <h3 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-fg">
            Awards & early <span className="text-gradient">milestones</span>
          </h3>
        </div>
        <p className="max-w-md text-muted">
          Long before AI: school science exhibitions, art competitions and my first Python and Arduino courses in Skardu.
        </p>
      </div>

      <ul className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-4 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-6 lg:gap-5">
        {OTHERS.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.06} className="w-52 shrink-0 snap-center md:w-auto">
            <Polaroid cert={c} rotate={TILTS[i % TILTS.length]} onOpen={() => onOpen(c)} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

function Polaroid({ cert, rotate, onOpen }: { cert: Certificate; rotate: number; onOpen: () => void }) {
  const img = useImageCandidates(cert.image);
  const Icon = cert.kind === "award" ? Trophy : Award;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${cert.title}`}
      style={{ ["--r" as string]: `${rotate}deg` } as React.CSSProperties}
      className="polaroid group block w-full rounded-md bg-white p-2.5 pb-3 text-left text-zinc-900 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)] ring-1 ring-black/5"
    >
      <span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-zinc-100">
        {img.failed || !cert.image ? (
          <span className="grid h-full place-items-center bg-gradient-to-br from-amber-100 to-rose-100 text-amber-600">
            <Icon className="h-10 w-10" aria-hidden="true" />
          </span>
        ) : (
          <img
            src={img.src}
            alt=""
            loading="lazy"
            onError={img.next}
            className="h-full w-full object-cover sepia-[.25] transition duration-700 group-hover:scale-105 group-hover:sepia-0"
          />
        )}
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-zinc-800">
          <Icon className="h-3 w-3 text-amber-500" aria-hidden="true" />
          {cert.kind === "award" ? "Award" : "Course"}
        </span>
      </span>
      <span className="mt-2.5 block text-sm font-semibold leading-snug line-clamp-2">{cert.title.split(" — ")[0]}</span>
      <span className="mt-0.5 block text-xs text-zinc-500">
        {cert.provider.replace(" & College", "")}
        {cert.date ? ` · ${cert.date.split(", ").pop()}` : ""}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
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
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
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
