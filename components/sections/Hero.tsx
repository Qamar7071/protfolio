/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { ArrowRight, Download, Sparkles } from "lucide-react";

import { CERTIFICATES, EDUCATION, PROJECTS, SITE_CONFIG } from "@/lib/constants";
import Counter from "@/components/fx/Counter";
import HeroSceneLazy from "@/components/fx/HeroSceneLazy";
import ScrollTilt from "@/components/fx/ScrollTilt";

const LIVE = PROJECTS.filter((p) => p.liveUrl && (p.liveUrl as string) !== "#").length;
const VERIFIED = CERTIFICATES.filter((c) => c.verifyUrl !== "#").length;

const STATS = [
  { value: PROJECTS.length, label: "Projects built" },
  { value: LIVE, label: "Live apps you can open" },
  { value: VERIFIED, label: "Verified certificates" },
  { value: 3.5, decimals: 1, label: "CGPA, BS Artificial Intelligence" },
];

/* -------------------------------------------------------------------------- */
/*  HERO — product-page style: badge, big headline, two actions, and the      */
/*  strongest project shown in a browser window.                              */
/* -------------------------------------------------------------------------- */
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* background: soft grid + brand glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade" />
        {/* real 3D: a turning neural globe behind the headline */}
        <HeroSceneLazy className="absolute left-1/2 top-[-4rem] h-[44rem] w-[min(72rem,150vw)] -translate-x-1/2 [mask-image:radial-gradient(ellipse_55%_55%_at_50%_45%,#000_35%,transparent_75%)] opacity-90" />
        <div className="absolute left-1/2 top-[-12rem] h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand/25 via-brand-2/20 to-brand/10 blur-3xl opacity-70 dark:opacity-40" />
      </div>

      <div className="container-custom pt-14 pb-16 md:pt-24 md:pb-24 text-center">
        <div className="animate-fade-in-up">
          <a href="#contact" className="pill hover:text-fg transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="sm:hidden">Open to roles &amp; freelance</span>
            <span className="hidden sm:inline">{SITE_CONFIG.availability}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
          <h1 className="mx-auto mt-7 max-w-4xl text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-semibold tracking-[-0.045em] text-fg">
            AI/ML engineer building <span className="text-gradient">real, deployed</span> AI products
          </h1>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            I&apos;m {SITE_CONFIG.fullName}, a BS Artificial Intelligence student in {SITE_CONFIG.location}. I train,
            evaluate and ship machine-learning apps, AI agents and full-stack websites that people can open and use
            today.
          </p>
        </div>

        <div style={{ animationDelay: "0.15s" }} className="animate-fade-in-up mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#projects" className="btn-primary w-full sm:w-auto !px-6 !py-3 text-[15px]">
            View my work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.resumeUrl}
            download={SITE_CONFIG.resumeFileName}
            className="btn-secondary w-full sm:w-auto !px-6 !py-3 text-[15px]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download résumé
          </a>
        </div>

        <div style={{ animationDelay: "0.2s" }} className="animate-fade-in-up mt-8 flex items-center justify-center gap-3 text-sm text-muted">
          <Image
            src="/qamar.webp"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover ring-2 ring-bg"
          />
          <span>
            <span className="font-medium text-fg">{EDUCATION.school}</span> · {EDUCATION.grade}
          </span>
        </div>

        {/* product shot */}
        <div style={{ animationDelay: "0.25s" }} className="animate-fade-in-up relative mx-auto mt-14 md:mt-20 max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute -inset-x-6 -bottom-10 top-10 -z-10 rounded-[2.5rem] bg-gradient-to-r from-brand/30 to-brand-2/30 blur-3xl opacity-50 dark:opacity-30"
          />
          <ScrollTilt>
          <div className="card overflow-hidden p-1.5 sm:p-2 shadow-[0_30px_80px_-30px_rgba(16,24,40,0.45)]">
            <div className="flex items-center gap-2 px-3 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="mx-auto hidden sm:flex items-center gap-2 rounded-md bg-subtle px-3 py-1 text-xs text-muted">
                cropdoc-gb.vercel.app
              </span>
              <span className="w-12 hidden sm:block" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
              <Image
                src="/projects/cropdoc-gb.webp"
                alt="CropDoc GB live scan naming potato early blight with 90% confidence and a heatmap"
                fill
                priority
                sizes="(min-width: 1024px) 1000px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          </ScrollTilt>

          {/* floating facts */}
          <div className="card absolute -left-4 lg:-left-12 top-1/3 hidden md:block p-4 text-left w-56 shadow-xl">
            <p className="text-xs font-medium text-muted">Real-world accuracy</p>
            <p className="mt-1 text-2xl font-semibold text-fg">68.1%</p>
            <p className="mt-1 text-xs text-muted">up from 23.4% with lab photos only</p>
          </div>
          <div className="card absolute -right-4 lg:-right-10 bottom-10 hidden md:flex items-center gap-3 p-3 pr-4 text-left shadow-xl">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-r from-brand to-brand-2 text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-fg">CropDoc GB</span>
              <span className="block text-xs text-muted">AI plant-disease scanner</span>
            </span>
          </div>
        </div>

        {/* stats */}
        <dl className="mx-auto mt-16 md:mt-20 grid max-w-4xl grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface px-4 py-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <Counter
                  to={s.value}
                  decimals={s.decimals ?? 0}
                  className="block font-display text-3xl sm:text-4xl font-semibold tracking-tight text-fg"
                />
                <span className="mt-1 block text-xs sm:text-sm text-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
