import { ArrowRight, Bot, Brain, Check, LineChart, Wand2 } from "lucide-react";

import { SERVICES } from "@/lib/constants";
import BrandLogo from "@/components/ui/BrandLogo";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";

const ICONS = { Brain, LineChart, Bot, Wand2 } as const;

/* -------------------------------------------------------------------------- */
/*  SERVICES — four offer cards, like a product page's plans                  */
/* -------------------------------------------------------------------------- */
export default function Services() {
  return (
    <section id="services" className="section bg-subtle/60 border-y border-line">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Services"
          title="How I can"
          highlight="help you"
          description="Four kinds of work I take on. Each one ends with something you can open and use, not just a report."
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS] ?? Brain;
            return (
              <Reveal as="li" key={s.id} delay={i * 0.05} className="card card-hover p-6 flex flex-col">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/15 text-brand ring-1 ring-brand/20">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-fg">{s.title}</h3>
                <p className="mt-1 text-sm font-medium text-brand">{s.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-fg/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {s.tools.map((t) => (
                    <li key={t} className="chip !py-1">
                      <span className="grid h-4 w-4 place-items-center rounded bg-white">
                        <BrandLogo name={t} size={10} square />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted">
                  <span className="font-medium text-fg">Good fit:</span> {s.idealFor}
                </p>
                <a href="#contact" className="btn-secondary mt-6 w-full">
                  Discuss this
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
