"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  FileText,
  Github,
  Microscope,
  Rocket,
  Star,
  X,
} from "lucide-react";

import { PROJECTS, PROJECT_CATEGORIES, SOCIAL_LINKS } from "@/lib/constants";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import SectionHeader from "@/components/ui/SectionHeader";
import Tilt3D from "@/components/fx/Tilt3D";

type Project = (typeof PROJECTS)[number];
type Category = (typeof PROJECT_CATEGORIES)[number];

const isLive = (p: Project) => Boolean(p.liveUrl) && (p.liveUrl as string) !== "#";
const hasCode = (p: Project) => Boolean(p.githubUrl) && (p.githubUrl as string) !== "#";
const contain = (p: Project) => "imageFit" in p && p.imageFit === "contain";
const field = <K extends string>(p: Project, k: K) =>
  (k in p ? (p as unknown as Record<K, unknown>)[k] : undefined) as string | readonly string[] | undefined;

const FIRST = 6;

/* -------------------------------------------------------------------------- */
/*  PROJECTS — filter tabs, card grid, "show all", details dialog             */
/* -------------------------------------------------------------------------- */
export default function Projects() {
  const [category, setCategory] = useState<Category>("All");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: PROJECTS.length };
    PROJECTS.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, []);

  const list = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const visible = showAll ? list : list.slice(0, FIRST);

  return (
    <section id="projects" className="section bg-subtle/60 border-y border-line">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects you can"
          highlight="open and try"
          description="Deployed AI and ML apps, agents and websites. Open any project for its dataset, method and results, with code linked where it's public."
        />

        {/* filter */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="-mx-5 px-5 mb-10 flex gap-2 overflow-x-auto no-scrollbar sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
        >
          {PROJECT_CATEGORIES.map((c) => {
            const on = c === category;
            return (
              <button
                key={c}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => {
                  setCategory(c);
                  setShowAll(false);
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

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Tilt3D>
                  <ProjectCard project={p} onOpen={() => setSelected(p)} />
                </Tilt3D>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          {list.length > FIRST && (
            <button type="button" onClick={() => setShowAll((s) => !s)} className="btn-secondary">
              {showAll ? "Show fewer" : `Show all ${list.length} projects`}
              <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} aria-hidden="true" />
            </button>
          )}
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
function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="group card card-hover h-full overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${project.featured ? "Featured: " : ""}Open details for ${project.title}`}
        className="relative block aspect-project overflow-hidden bg-subtle border-b border-line"
      >
        <ProjectImage
          project={project}
          className="transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
        />
        {project.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-semibold text-fg backdrop-blur ring-1 ring-line">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
            Featured
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-brand">{project.category}</p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug text-fg">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">{project.description}</p>
        <ul className="mt-4 mb-5 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto -mx-5 -mb-2 flex items-center gap-1 border-t border-line px-5 pt-2">
          <button type="button" onClick={onOpen} className="btn-ghost !px-3 !py-2 -ml-3">
            Details
          </button>
          <span className="ml-auto flex items-center gap-1">
            {isLive(project) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !px-3 !py-2"
                aria-label={`Open ${project.title} live`}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live
              </a>
            )}
            {hasCode(project) && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !px-3 !py-2"
                aria-label={`Source code of ${project.title}`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Code
              </a>
            )}
          </span>
        </div>
      </div>
    </article>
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
