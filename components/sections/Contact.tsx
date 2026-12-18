"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  User,
  Building2,
  Briefcase,
  Calendar,
  DollarSign,
  MessageSquare,
  CheckCircle2,
  Loader2,
  Zap,
  Clock,
  Shield,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import BrandLogo from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/fx/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Form options                                                              */
/* -------------------------------------------------------------------------- */
const SERVICES = [
  "AI Chatbot Development",
  "AI-Powered Website",
  "Prompt Engineering",
  "Custom AI/ML Model",
  "Data Analysis / Preprocessing",
  "Python Development",
  "Other / Not sure",
];

const TIMELINES = [
  "ASAP — Urgent",
  "Within 1 week",
  "Within 1 month",
  "1 – 3 months",
  "Flexible",
];

const BUDGETS = [
  "Under $100",
  "$100 – $500",
  "$500 – $2,000",
  "$2,000 – $5,000",
  "$5,000+",
  "Let's discuss",
];

/* Direct channels shown in the left panel */
const CHANNELS = [
  {
    label: "Email",
    logo: "Gmail",
    value: SITE_CONFIG.email,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE_CONFIG.email}`,
  },
  { label: "WhatsApp", logo: "WhatsApp", value: SITE_CONFIG.phone, href: SOCIAL_LINKS.whatsapp },
  { label: "LinkedIn", logo: "LinkedIn", value: "Qamar Abbas", href: SOCIAL_LINKS.linkedin },
  { label: "Fiverr", logo: "Fiverr", value: "Hire me on Fiverr", href: SOCIAL_LINKS.fiverr },
  { label: "GitHub", logo: "GitHub", value: "Qamar7071", href: SOCIAL_LINKS.github },
] as const;

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */
type FormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  projectTitle: string;
  description: string;
  timeline: string;
  budget: string;
  notes: string;
};

const INITIAL: FormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  projectTitle: "",
  description: "",
  timeline: "",
  budget: "",
  notes: "",
};

/* -------------------------------------------------------------------------- */
/*  WhatsApp message builder                                                  */
/* -------------------------------------------------------------------------- */
function buildWhatsAppMessage(d: FormData): string {
  const lines: string[] = [
    "🌟 *New Project Inquiry from Portfolio!*",
    "",
    "👤 *Client Details*",
    `Name: ${d.name}`,
    `Email: ${d.email}`,
  ];
  if (d.company.trim()) lines.push(`Company: ${d.company}`);
  if (d.phone.trim()) lines.push(`Phone: ${d.phone}`);

  lines.push("", "🎯 *Project Details*");
  lines.push(`Service: ${d.service}`);
  lines.push(`Title: ${d.projectTitle}`);
  lines.push("", "📝 *Description:*", d.description);

  lines.push("");
  if (d.timeline) lines.push(`📅 Timeline: ${d.timeline}`);
  if (d.budget) lines.push(`💰 Budget: ${d.budget}`);

  if (d.notes.trim()) {
    lines.push("", "📎 *Additional Notes:*", d.notes);
  }

  lines.push("", "---", "_Sent from Qamar's portfolio contact form_ ✨");
  return lines.join("\n");
}

function sendToWhatsApp(message: string) {
  const phoneDigits = SITE_CONFIG.phone.replace(/[^0-9]/g, "");
  const url = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}


/* -------------------------------------------------------------------------- */
/*  CONTACT SECTION                                                           */
/* -------------------------------------------------------------------------- */
export default function Contact() {
  const [data, setData] = useState<FormData>(INITIAL);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
  };

  const validate = (): string | null => {
    if (!data.name.trim()) return "Please enter your name";
    if (!data.email.trim()) return "Please enter your email";
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return "Please enter a valid email";
    if (!data.service) return "Please select a service";
    if (!data.projectTitle.trim()) return "Please enter a project title";
    if (!data.description.trim()) return "Please describe your project";
    if (data.description.trim().length < 20) return "Please add a bit more detail (at least 20 characters)";
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }

    setSending(true);
    setTimeout(() => {
      sendToWhatsApp(buildWhatsAppMessage(data));
      setSent(true);
      setSending(false);
      toast.success("WhatsApp opening — hit Send to deliver!");
      setTimeout(() => {
        setSent(false);
        setData(INITIAL);
      }, 4000);
    }, 400);
  };

  return (
    <section id="contact" className="section">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build"
          highlight="something great"
          description="Tell me what you're working on. I reply to every inquiry myself, usually within 24 hours."
        />

        <div className="grid gap-5 lg:grid-cols-5">
          {/* channels */}
          <Reveal className="card p-6 sm:p-7 lg:col-span-2 flex flex-col">
            <h3 className="text-sm font-semibold text-muted">Reach me directly</h3>
            <ul className="mt-4 space-y-1">
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-subtle transition-colors"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-line">
                      <BrandLogo name={c.logo} size={20} square />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted">{c.label}</span>
                      <span className="block truncate text-sm font-medium text-fg">{c.value}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-fg" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-4 border-t border-line pt-6">
              <WhyPoint icon={<Clock className="h-4 w-4" />} title="Reply within 24 hours" desc="Every inquiry gets a personal answer, not an auto-responder." />
              <WhyPoint icon={<Zap className="h-4 w-4" />} title="Working software, not slides" desc="Deployed apps you can open today." />
              <WhyPoint icon={<Shield className="h-4 w-4" />} title="Clear estimate first" desc="You see scope and price before any work starts." />
            </ul>
            <p className="mt-auto pt-6 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.location}, working with clients remotely
            </p>
          </Reveal>

          {/* form */}
          <Reveal delay={0.08} className="card p-6 sm:p-8 lg:col-span-3">
            {sent ? (
              <SuccessState onReset={() => setSent(false)} />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="mb-2">
                    <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-fg mb-1">
                      Project inquiry
                    </h3>
                    <p className="text-sm text-muted">
                      Fill this in and it opens WhatsApp with your brief ready to send.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field id="f-name" label="Your name" required icon={<User className="w-4 h-4" />}>
                      <input
                        id="f-name"
                        type="text"
                        autoComplete="name"
                        value={data.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="John Doe"
                        disabled={sending}
                        className="form-input"
                      />
                    </Field>
                    <Field id="f-email" label="Email" required icon={<Mail className="w-4 h-4" />}>
                      <input
                        id="f-email"
                        type="email"
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="you@example.com"
                        disabled={sending}
                        className="form-input"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field id="f-company" label="Company" icon={<Building2 className="w-4 h-4" />}>
                      <input
                        id="f-company"
                        type="text"
                        autoComplete="organization"
                        value={data.company}
                        onChange={(e) => update("company", e.target.value)}
                        placeholder="Optional"
                        disabled={sending}
                        className="form-input"
                      />
                    </Field>
                    <Field id="f-phone" label="Phone" icon={<Phone className="w-4 h-4" />}>
                      <input
                        id="f-phone"
                        type="tel"
                        autoComplete="tel"
                        value={data.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="Optional"
                        disabled={sending}
                        className="form-input"
                      />
                    </Field>
                  </div>

                  <div className="pt-1 border-t border-line" />

                  <Field id="f-service" label="What service do you need?" required icon={<Briefcase className="w-4 h-4" />}>
                    <select
                      id="f-service"
                      value={data.service}
                      onChange={(e) => update("service", e.target.value)}
                      disabled={sending}
                      className="form-input"
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field id="f-title" label="Project title" required icon={<Sparkles className="w-4 h-4" />}>
                    <input
                      id="f-title"
                      type="text"
                      value={data.projectTitle}
                      onChange={(e) => update("projectTitle", e.target.value)}
                      placeholder="e.g. Customer Support Chatbot for E-commerce"
                      disabled={sending}
                      className="form-input"
                    />
                  </Field>

                  <Field
                    id="f-description"
                    label="Project description"
                    required
                    icon={<MessageSquare className="w-4 h-4" />}
                    hint={`${data.description.length}/500 chars · min 20`}
                  >
                    <textarea
                      id="f-description"
                      value={data.description}
                      onChange={(e) => update("description", e.target.value.slice(0, 500))}
                      placeholder="Describe your project — what you want to build, your goals, any specific requirements..."
                      rows={4}
                      disabled={sending}
                      className="form-input resize-none"
                    />
                  </Field>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field id="f-timeline" label="Timeline" icon={<Calendar className="w-4 h-4" />}>
                      <select
                        id="f-timeline"
                        value={data.timeline}
                        onChange={(e) => update("timeline", e.target.value)}
                        disabled={sending}
                        className="form-input"
                      >
                        <option value="">Select...</option>
                        {TIMELINES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field id="f-budget" label="Budget" icon={<DollarSign className="w-4 h-4" />}>
                      <select
                        id="f-budget"
                        value={data.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        disabled={sending}
                        className="form-input"
                      >
                        <option value="">Select...</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field id="f-notes" label="Additional notes" hint="Optional">
                    <textarea
                      id="f-notes"
                      value={data.notes}
                      onChange={(e) => update("notes", e.target.value.slice(0, 300))}
                      placeholder="Anything else you'd like to share?"
                      rows={2}
                      disabled={sending}
                      className="form-input resize-none"
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={sending}
                    className={cn("btn-brand w-full !py-3.5 text-base", sending && "opacity-70 pointer-events-none")}
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        Preparing your message...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" aria-hidden="true" />
                        Send inquiry on WhatsApp
                      </>
                    )}
                  </button>

                  <p className="text-xs text-muted text-center">
                    Hit Send in WhatsApp to deliver it. Nothing is stored on this site.
                  </p>
                </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                            */
/* -------------------------------------------------------------------------- */
function WhyPoint({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-subtle text-brand">{icon}</span>
      <span>
        <span className="block text-sm font-medium text-fg">{title}</span>
        <span className="block text-sm text-muted">{desc}</span>
      </span>
    </li>
  );
}

function Field({
  id,
  label,
  required,
  icon,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  icon?: React.ReactNode;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="flex items-center gap-1.5 text-sm font-medium text-fg">
          {icon && <span className="text-muted">{icon}</span>}
          {label}
          {required && <span className="text-brand">*</span>}
        </label>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-10 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-emerald-500/10 text-emerald-500"
      >
        <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
      </motion.div>
      <h3 className="text-2xl font-semibold text-fg">Almost there!</h3>
      <p className="mx-auto mt-2 mb-6 max-w-sm text-muted">
        WhatsApp opened with your inquiry filled in. Press <strong className="text-fg">Send</strong> there and Qamar
        will reply within 24 hours.
      </p>
      <button type="button" onClick={onReset} className="btn-secondary">
        Send another inquiry
      </button>
    </div>
  );
}
