import { ArrowUpRight, Bot, Download } from "lucide-react";

import { EDUCATION, EXPERIENCE, SITE_CONFIG } from "@/lib/constants";
import BrandLogo, { getLogo } from "@/components/ui/BrandLogo";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";

type Entry = {
  key: string;
  logo: string;
  title: string;
  org: string;
  link?: string;
  period: string;
  location: string;
  current?: boolean;
  facts?: string[];
  description: string;
  tags: readonly string[];
};

const ENTRIES: Entry[] = [
  {
    key: "education",
    logo: EDUCATION.logo,
    title: EDUCATION.degree,
    org: EDUCATION.school,
    period: EDUCATION.period,
    location: EDUCATION.location,
    current: true,
    facts: [EDUCATION.grade, EDUCATION.semester],
    description: EDUCATION.description,
    tags: EDUCATION.tags,
  },
  ...EXPERIENCE.map((e) => ({
    key: e.role,
    logo: e.logo,
    title: e.role,
    org: e.company,
    link: e.link,
    period: e.period,
    location: e.location,
    description: e.description,
    tags: e.tags,
  })),
];

const dash = (s: string) => s.replace("—", "–");

/* -------------------------------------------------------------------------- */
/*  EXPERIENCE & EDUCATION — a clean vertical timeline of cards               */
/* -------------------------------------------------------------------------- */
export default function Experience() {
  return (
    <section id="experience" className="section bg-subtle/60 border-y border-line">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Experience & education"
          title="Where I study and"
          highlight="where I've worked"
        />

        <ol className="relative mx-auto max-w-3xl space-y-5 before:absolute before:left-[1.4rem] before:top-4 before:bottom-4 before:w-px before:bg-line sm:before:left-7">
          {ENTRIES.map((e, i) => (
            <Reveal as="li" key={e.key} delay={i * 0.05} className="relative flex gap-4 sm:gap-6">
              <span className="relative z-10 grid h-11 w-11 sm:h-14 sm:w-14 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-line shadow-sm">
                {getLogo(e.logo) ? (
                  <BrandLogo name={e.logo} size={e.logo === "STMU" ? 36 : 26} square />
                ) : (
                  <Bot className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                )}
              </span>
              <article className="card flex-1 min-w-0 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-fg">{e.title}</h3>
                  <span className="text-sm text-muted">{dash(e.period)}</span>
                </div>
                <p className="mt-0.5 text-sm">
                  {e.link ? (
                    <a href={e.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand hover:underline">
                      {e.org}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-medium text-brand">{e.org}</span>
                  )}
                  <span className="text-muted"> · {e.location}</span>
                </p>
                {(e.current || e.facts) && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {e.current && (
                      <li className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        Currently enrolled
                      </li>
                    )}
                    {e.facts?.map((f) => (
                      <li key={f} className="chip">
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-3 text-sm leading-relaxed text-muted">{e.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>

        <div className="mt-10 flex justify-center">
          <a href={SITE_CONFIG.resumeUrl} download={SITE_CONFIG.resumeFileName} className="btn-secondary">
            <Download className="h-4 w-4" aria-hidden="true" />
            Download full résumé
          </a>
        </div>
      </div>
    </section>
  );
}
