import { Brain, GraduationCap, Server } from "lucide-react";

import { SKILL_CATEGORIES } from "@/lib/constants";
import { getLogo } from "@/lib/logos";
import BrandLogo from "@/components/ui/BrandLogo";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";
import { cn } from "@/lib/utils";

const ICONS = [Brain, Server, GraduationCap];

/* -------------------------------------------------------------------------- */
/*  SKILLS — three cards: daily-use ML, daily-use backend, learning now       */
/* -------------------------------------------------------------------------- */
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Skills & tools"
          title="The stack I"
          highlight="work with"
          description="Tools I use every week, and the ones I'm still learning. I only list what I can explain in an interview."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, i) => {
            const Icon = ICONS[i] ?? Brain;
            const learning = cat.level === "learning";
            return (
              <Reveal key={cat.title} delay={i * 0.06} className="card p-6 sm:p-7 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/15 text-brand ring-1 ring-brand/20">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="chip">
                    <span
                      className={cn("h-1.5 w-1.5 rounded-full", learning ? "bg-amber-400" : "bg-emerald-500")}
                      aria-hidden="true"
                    />
                    {learning ? "Learning" : "Daily use"}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-fg">{cat.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{cat.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-subtle px-2.5 py-1.5 text-[13px] font-medium text-fg/85"
                    >
                      {getLogo(s) && (
                        <span className="grid h-5 w-5 place-items-center rounded bg-white">
                          <BrandLogo name={s} size={13} square />
                        </span>
                      )}
                      {s.replace(" (Basic)", "")}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
