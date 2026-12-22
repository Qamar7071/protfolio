"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  FileText,
  Github,
  Microscope,
  Rocket,
  X,
} from "lucide-react";

import { PROJECTS, PROJECT_CATEGORIES, SOCIAL_LINKS } from "@/lib/constants";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import SectionHeader from "@/components/ui/SectionHeader";
import Showcase, { SHOWCASE } from "@/components/sections/Showcase";

type Project = (typeof PROJECTS)[number];
type Category = (typeof PROJECT_CATEGORIES)[number];

const isLive = (p: Project) => Boolean(p.liveUrl) && (p.liveUrl as string) !== "#";
const hasCode = (p: Project) => Boolean(p.githubUrl) && (p.githubUrl as string) !== "#";
const contain = (p: Project) => "imageFit" in p && p.imageFit === "contain";
const field = <K extends string>(p: Project, k: K) =>
  (k in p ? (p as unknown as Record<K, unknown>)[k] : undefined) as string | readonly string[] | undefined;

const SHOWN = new Set(SHOWCASE.map((s) => s.id));
const ARCHIVE = PROJECTS.filter((p) => !SHOWN.has(p.id));

/* -------------------------------------------------------------------------- */
/*  PROJECTS — featured case studies, then the project index, details dialog */
/* -------------------------------------------------------------------------- */
export default function Projects() {
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: ARCHIVE.length };
    ARCHIVE.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, []);

  const list = category === "All" ? ARCHIVE : ARCHIVE.filter((p) => p.category === category);

  return (
    <section id="projects" className="section bg-subtle/60 border-y border-line">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects you can"
          highlight="open and try"
          description="Deployed AI and ML apps, agents and websites. Open any project for its dataset, method and results, with code linked where it's public."
        />

        <Showcase onOpen={setSelected} />

        <div className="mt-20 sm:mt-28 mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The index</p>
            <h3 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-fg">
              {ARCHIVE.length} more things I&apos;ve <span className="text-gradient">shipped</span>
            </h3>
            <p className="mt-2 text-muted">ML models, assistants and websites, all deployed.</p>
          </div>

        {/* filter */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="-mx-5 px-5 flex gap-2 overflow-x-auto no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap md:justify-end"
        >
          {PROJECT_CATEGORIES.filter((c) => (counts[c] ?? 0) > 0).map((c) => {
            const on = c === category;
            return (
              <button
                key={c}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => {
                  setCategory(c);
                }}
                className={cn(
                  "shrink-0 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  on ? "border-fg bg-fg text-bg" : "border-line bg-surface text-muted hover:text-fg",
                )}
              >
                {c}
                <span className={cn("text-xs", on ? "text-bg/70" : "text-muted/80")}>{counts[c] ?? 0}</span>
              </button>
            );
          })}
        </div>
        </div>

        <ProjectIndex list={list} onOpen={setSelected} />

        <div className="mt-10 flex justify-center">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github className="h-4 w-4" aria-hidden="true" />
            Everything on GitHub
          </a>
        </div>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Index list: an editorial table of projects. On a mouse, a preview of the  */
/*  hovered project follows the cursor; on touch, each row has a thumbnail.   */
/* -------------------------------------------------------------------------- */
function ProjectIndex({ list, onOpen }: { list: readonly Project[]; onOpen: (p: Project) => void }) {
  const [hover, setHover] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="relative">
      <div className="hidden md:grid grid-cols-[3rem_1fr_11rem_14rem_2rem] gap-4 border-b border-line px-4 pb-3 text-xs font-medium uppercase tracking-wider text-muted">
        <span>No.</span>
        <span>Project</span>
        <span>Type</span>
        <span>Built with</span>
        <span />
      </div>
      <motion.ul layout className="border-b border-line">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-line first:border-t-0"
            >
              <button
                type="button"
                onClick={() => onOpen(p)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p)}
                onFocus={() => setHover(null)}
                aria-label={`${p.featured ? "Featured: " : ""}Open details for ${p.title}`}
                className="group relative grid w-full grid-cols-[4.5rem_1fr_1.5rem] md:grid-cols-[3rem_1fr_11rem_14rem_2rem] items-center gap-4 overflow-hidden px-1 md:px-4 py-4 md:py-6 text-left"
              >
                {/* sweep fill on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-fg/[0.04] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
                />
                <span className="relative font-mono text-sm text-muted hidden md:block">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative md:hidden block aspect-[4/3] overflow-hidden rounded-lg border border-line bg-subtle">
                  <ProjectImage project={p} />
                </span>
                <span className="relative min-w-0">
                  <span className="block text-base sm:text-lg md:text-2xl font-semibold tracking-tight text-fg transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:group-hover:translate-x-2">
                    {p.title.split(" — ")[0]}
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-muted md:transition-transform md:duration-500 md:group-hover:translate-x-2">
                    {p.title.split(" — ")[1] ? (
                      <>
                        {p.title.split(" — ")[1]}
                        <span className="md:hidden"> · {p.category}</span>
                      </>
                    ) : (
                      <span className="md:hidden">{p.category}</span>
                    )}
                  </span>
                </span>
                <span className="relative hidden md:block text-sm text-muted">{p.category}</span>
                <span className="relative hidden md:block truncate text-sm text-muted">{p.tech.slice(0, 3).join(" · ")}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="relative h-5 w-5 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-fg"
                />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* cursor-following preview (mouse only) */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        <AnimatePresence>
          {hover && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="translate-x-8 -translate-y-1/2"
            >
              <div className="relative h-48 w-72 overflow-hidden rounded-2xl border border-line bg-subtle shadow-2xl">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={hover.id}
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <ProjectImage project={hover} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function ProjectImage({ project, className }: { project: Project; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="absolute inset-0 grid place-items-center text-muted">
        <Code2 className="h-10 w-10" aria-hidden="true" />
      </span>
    );
  }
  return (
    <img
      src={project.image}
      alt=""
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
      className={cn(
        "absolute inset-0 h-full w-full",
        contain(project) ? "object-contain bg-[#0a1e3a]" : "object-cover object-top",
        className,
      )}
    />
  );
}

/* -------------------------------------------------------------------------- */
function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    lockScroll();
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onEsc);
    };
  }, [project, onClose]);

  const dataset = project ? (field(project, "dataset") as string | undefined) : undefined;
  const methodology = project ? (field(project, "methodology") as string | undefined) : undefined;
  const evaluation = project ? (field(project, "evaluation") as readonly string[] | undefined) : undefined;
  const disclaimer = project ? (field(project, "disclaimer") as string | undefined) : undefined;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl border border-line bg-surface shadow-2xl"
          >
            <div className="relative aspect-project bg-subtle">
              <ProjectImage project={project} />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-surface/90 text-fg ring-1 ring-line backdrop-blur hover:bg-surface"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold text-brand">{project.category}</p>
              <h2 id="project-title" className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-fg">
                {project.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{project.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>

              {dataset && (
                <Block icon={<Database className="h-4 w-4" />} title="Dataset">
                  <p>{dataset}</p>
                </Block>
              )}
              {methodology && (
                <Block icon={<Microscope className="h-4 w-4" />} title="Method">
                  <p>{methodology}</p>
                </Block>
              )}
              {evaluation && evaluation.length > 0 && (
                <Block icon={<BarChart3 className="h-4 w-4" />} title="Results" accent>
                  <ul className="space-y-2">
                    {evaluation.map((e) => (
                      <li key={e} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        {e}
                      </li>
                    ))}
                  </ul>
                </Block>
              )}
              {disclaimer && (
                <Block icon={<AlertTriangle className="h-4 w-4" />} title="Note" warn>
                  <p>{disclaimer}</p>
                </Block>
              )}

              {isLive(project) || hasCode(project) ? (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                  {isLive(project) && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      Live demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {hasCode(project) && (
                    <>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        <Github className="h-4 w-4" aria-hidden="true" />
                        Source code
                      </a>
                      <a
                        href={`${project.githubUrl}#readme`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        README
                      </a>
                    </>
                  )}
                </div>
              ) : (
                <div className="mt-8 flex gap-3 rounded-2xl border border-line bg-subtle p-4 text-sm text-muted">
                  <Rocket className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <p>
                    <span className="font-medium text-fg">Not published yet.</span> Ask me for a walkthrough
                    through the contact form.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({
  icon,
  title,
  children,
  accent,
  warn,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  accent?: boolean;
  warn?: boolean;
}) {
  return (
    <div
      className={cn(
        "mt-5 rounded-2xl border p-5 text-sm leading-relaxed",
        warn
          ? "border-amber-300/50 bg-amber-50 text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/[0.07] dark:text-amber-100/90"
          : accent
            ? "border-brand/25 bg-brand/[0.05] text-fg/90"
            : "border-line bg-subtle text-fg/85",
      )}
    >
      <h3
        className={cn(
          "mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]",
          warn ? "text-amber-700 dark:text-amber-300" : accent ? "text-brand" : "text-muted",
        )}
      >
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}
