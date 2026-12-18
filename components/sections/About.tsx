import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  Brain,
  Database,
  GraduationCap,
  LayoutTemplate,
  MapPin,
  Network,
  ScanEye,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { ABOUT, CERTIFICATES, EDUCATION, SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";
import Tilt3D from "@/components/fx/Tilt3D";

const VERIFIED = CERTIFICATES.filter((c) => c.verifyUrl !== "#").length;

const FEATURES = [
  {
    icon: Brain,
    title: "Machine-learning models",
    desc: "Regression, classification, ensembles and CNNs, trained, compared and evaluated honestly on held-out data.",
  },
  {
    icon: Bot,
    title: "AI agents & LLM apps",
    desc: "Tool-using agents, multi-agent trip planners and scoped chatbots that answer in English, Urdu and Roman Urdu.",
  },
  {
    icon: ScanEye,
    title: "Computer vision",
    desc: "Live-camera plant-disease detection with Grad-CAM heatmaps and confidence that says when it isn't sure.",
  },
  {
    icon: LayoutTemplate,
    title: "Full-stack web",
    desc: "Flask APIs, React and Firebase apps with owner dashboards, deployed on Vercel and Render.",
  },
  {
    icon: Database,
    title: "Data & SQL",
    desc: "Cleaning, exploring and charting data with Pandas, NumPy and SQL, written up so others can follow it.",
  },
  {
    icon: Network,
    title: "Knowledge graphs",
    desc: "OWL ontologies built in Protégé, checked with a reasoner and drawn as interactive relationship graphs.",
  },
];

/* -------------------------------------------------------------------------- */
/*  ABOUT — intro card + "at a glance" card, then six capability cards.       */
/* -------------------------------------------------------------------------- */
export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-custom">
        <SectionHeader
          eyebrow="About me"
          title="From datasets to"
          highlight="apps people use"
          description="I learn by building: every course I finish turns into a project that runs online."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {/* intro */}
          <Reveal className="card p-6 sm:p-8 lg:col-span-2">
            <div className="flex flex-col sm:flex-row gap-6">
              <Image
                src="/qamar.webp"
                alt={`Portrait of ${SITE_CONFIG.fullName}`}
                width={160}
                height={160}
                className="h-28 w-28 sm:h-36 sm:w-36 shrink-0 rounded-2xl object-cover ring-1 ring-line"
              />
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-medium leading-relaxed text-fg">{ABOUT.intro}</p>
                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted">
                  {ABOUT.paragraphs.slice(1).map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* at a glance */}
          <Reveal delay={0.08} className="card p-6 sm:p-8 flex flex-col">
            <h3 className="text-sm font-semibold text-muted">At a glance</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <Fact icon={GraduationCap} label={EDUCATION.degree} value={`${EDUCATION.school}, ${EDUCATION.grade}`} />
              <Fact icon={Sparkles} label={`${VERIFIED} verified certificates`} value="IBM, DeepLearning.AI, Michigan, Microsoft and more" />
              <Fact icon={MapPin} label={SITE_CONFIG.location} value="Remote work with clients anywhere" />
            </ul>
            <div className="mt-auto pt-6 flex flex-wrap gap-2">
              <a href="#contact" className="btn-primary">
                Start a project
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* capabilities */}
        <h3 className="mt-16 mb-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">
          What I build
        </h3>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 3) * 0.06}>
              <Tilt3D className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/15 text-brand ring-1 ring-brand/20">
                <f.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h4 className="mt-5 text-lg font-semibold text-fg">{f.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
              </Tilt3D>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-subtle text-brand">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span>
        <span className="block font-medium text-fg">{label}</span>
        <span className="block text-muted">{value}</span>
      </span>
    </li>
  );
}
