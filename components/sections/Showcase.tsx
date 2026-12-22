"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Github, Layers } from "lucide-react";

import { PROJECTS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Counter from "@/components/fx/Counter";
import Signature, { type SignatureKind } from "@/components/fx/Signatures";

type Project = (typeof PROJECTS)[number];

/* Hand-picked case studies. Each has its own accent colour, a "signature"
   diagram of how it works, and the numbers a visitor should remember.
   Numbers come straight from each project's own evaluation in lib/constants. */
export const SHOWCASE: {
  id: string;
  accent: string; // RGB triple
  kicker: string;
  signature: SignatureKind;
  signatureLabel: string;
  stats: [string, string][];
}[] = [
  {
    id: "cropdoc-gb",
    accent: "16 185 129",
    kicker: "Computer vision for farmers",
    signature: "scan",
    signatureLabel: "Live leaf scan",
    stats: [
      ["68.1%", "real-world accuracy, up from 23.4%"],
      ["6 ms", "per photo on a CPU"],
      ["38", "disease classes"],
    ],
  },
  {
    id: "raahi-ai-travel-concierge",
    accent: "14 165 233",
    kicker: "Multi-agent AI system",
    signature: "agents",
    signatureLabel: "Agents at work",
    stats: [
      ["8", "specialist AI agents"],
      ["12", "server-side tools"],
      ["3", "LLM providers it can switch between"],
    ],
  },
  {
    id: "explore-gilgit-baltistan",
    accent: "245 158 11",
    kicker: "Ontology & knowledge graph",
    signature: "graph",
    signatureLabel: "Knowledge graph",
    stats: [
      ["147", "places and things modelled"],
      ["335", "relationships"],
      ["10", "districts covered"],
    ],
  },
  {
    id: "kkh-road-status",
    accent: "244 63 94",
    kicker: "Risk forecasting",
    signature: "road",
    signatureLabel: "Tomorrow's road risk",
    stats: [
      ["0.944", "ROC-AUC on simulated data"],
      ["805 km", "of highway"],
      ["8", "road segments forecast daily"],
    ],
  },
];

const byId = (id: string) => PROJECTS.find((p) => p.id === id) as Project;
const ok = (u?: string) => Boolean(u) && u !== "#";

/* On large screens each chapter pins under the navbar and the earlier ones
   sink back as the next slides over; on phones they simply follow each other. */
export default function Showcase({ onOpen }: { onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = SHOWCASE.length;

  return (
    <div ref={ref} className="relative">
      {SHOWCASE.map((s, i) => (
        <Chapter key={s.id} i={i} n={n} progress={scrollYProgress} project={byId(s.id)} meta={s} onOpen={onOpen} />
      ))}
    </div>
  );
}

function Chapter({
  i,
  n,
  progress,
  project,
  meta,
  onOpen,
}: {
  i: number;
  n: number;
  progress: MotionValue<number>;
  project: Project;
  meta: (typeof SHOWCASE)[number];
  onOpen: (p: Project) => void;
}) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : 0.35]);
  const contain = "imageFit" in project && project.imageFit === "contain";
  const flip = i % 2 === 1;
  const num = String(i + 1).padStart(2, "0");
  const wrap = useRef<HTMLDivElement>(null);

  /* Pin under the navbar, but never before the whole chapter has been seen:
     a chapter taller than the window pins with its bottom edge on screen. */
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const want = (5.5 + i * 1.1) * rem;
      const h = (el.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
      el.style.top = `${Math.min(want, window.innerHeight - h - 16)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [i]);

  return (
    <div ref={wrap} className="pb-8 md:pb-12 lg:sticky" style={{ top: `calc(5.5rem + ${i * 1.1}rem)` }}>
      <motion.article
        style={{ scale, ["--acc" as string]: meta.accent } as never}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="group/ch relative origin-top overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(0_0_0/0.45)]"
      >
        {/* accent wash + giant chapter number */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className={cn("absolute -top-32 h-80 w-80 rounded-full blur-3xl opacity-40 dark:opacity-30", flip ? "-right-24" : "-left-24")}
            style={{ background: "rgb(var(--acc))" }}
          />
          <span
            className={cn(
              "absolute -bottom-10 select-none font-semibold leading-none tracking-tighter text-transparent text-[9rem] sm:text-[13rem] lg:text-[16rem]",
              flip ? "left-4" : "right-4",
            )}
            style={{ WebkitTextStroke: "1px rgb(var(--acc) / 0.28)" }}
          >
            {num}
          </span>
        </div>
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-bg" />

        <div className="relative grid gap-6 p-5 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:p-10">
          <div className={cn("flex flex-col", flip && "lg:order-2")}>
            <div className="flex items-center gap-3 text-sm">
              <span className="font-mono" style={{ color: "rgb(var(--acc))" }}>
                {num} / {String(n).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-line" />
              <span className="font-medium text-muted">{meta.kicker}</span>
            </div>
            <h3 className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-fg text-balance">
              {project.title}
            </h3>
            <p className="mt-3 text-muted leading-relaxed line-clamp-4 lg:line-clamp-none">{project.description}</p>

            <dl className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {meta.stats.map(([v, l]) => (
                <div key={l} className="relative overflow-hidden rounded-2xl border border-line bg-bg/60 p-3 sm:p-4">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5" style={{ background: "rgb(var(--acc))" }} />
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-xl sm:text-2xl font-semibold tracking-tight text-fg tabular-nums">
                    <StatValue value={v} />
                  </dd>
                  <dd className="mt-1 text-[11px] sm:text-xs leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.tech.slice(0, 5).map((t) => (
                <li key={t} className="pill">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-6 lg:mt-auto lg:pt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="btn text-white shadow-[0_10px_30px_-12px_rgb(var(--acc))] hover:brightness-110"
                style={{ background: "rgb(var(--acc))" }}
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                Case study
              </button>
              {ok(project.liveUrl) && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Open live
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {ok(project.githubUrl) && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  aria-label={`Code for ${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Code
                </a>
              )}
            </div>
          </div>

          {/* visual: browser shot + floating signature diagram */}
          <div className={cn("relative", flip && "lg:order-1")}>
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`Open the case study for ${project.title}`}
              className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-subtle aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[24rem]"
            >
              <span className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-line bg-surface/90 px-3 backdrop-blur">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 truncate text-[11px] text-muted">
                  {ok(project.liveUrl) ? new URL(project.liveUrl as string).host : project.title}
                </span>
              </span>
              <img
                src={project.image}
                alt=""
                loading="lazy"
                draggable={false}
                className={cn(
                  "absolute inset-0 top-8 h-[calc(100%-2rem)] w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]",
                  contain ? "object-contain bg-[#0a1e3a]" : "object-cover object-top",
                )}
              />
              <span className="absolute inset-0 top-8 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </button>

            <motion.figure
              initial={{ opacity: 0, y: 24, rotate: flip ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "pointer-events-none absolute -bottom-4 z-10 w-[13.5rem] sm:w-[16rem] rounded-2xl border border-line bg-surface/85 p-3 shadow-2xl backdrop-blur-md",
                flip ? "-right-2 sm:-right-4" : "-left-2 sm:-left-4",
              )}
            >
              <figcaption className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "rgb(var(--acc))" }} />
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "rgb(var(--acc))" }} />
                </span>
                {meta.signatureLabel}
              </figcaption>
              <div className="aspect-[200/110]">
                <Signature kind={meta.signature} />
              </div>
            </motion.figure>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/* "68.1%" → counts up to 68.1 and keeps the "%" */
function StatValue({ value }: { value: string }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return <>{value}</>;
  const decimals = m[1].includes(".") ? m[1].split(".")[1].length : 0;
  return <Counter to={parseFloat(m[1])} decimals={decimals} suffix={m[2]} duration={1.6} />;
}
