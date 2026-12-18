import { ArrowUpRight, Mail } from "lucide-react";

import { FOOTER_LINKS, SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import SocialLinks from "@/components/ui/SocialLinks";
import LocalTime from "@/components/fx/LocalTime";
import { Reveal } from "@/components/fx/Reveal";

const SOURCE_URL = "https://github.com/Qamar7071/protfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      {/* closing call to action */}
      <div className="container-custom pt-16">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-2 px-6 py-12 sm:px-12 sm:py-16 text-center text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-20 [--fg:255_255_255]" />
          <h2 className="relative text-3xl sm:text-4xl font-semibold tracking-tight">Have a project in mind?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/85">
            I&apos;m open to roles, internships and freelance work. Tell me what you need and I&apos;ll reply within
            24 hours.
          </p>
          <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#contact" className="btn w-full sm:w-auto bg-white text-indigo-700 hover:bg-white/90 !px-6 !py-3">
              Start a conversation
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="btn w-full sm:w-auto border border-white/40 text-white hover:bg-white/10 !px-6 !py-3"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </a>
          </div>
        </Reveal>
      </div>

      <div className="container-custom py-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-xl font-semibold text-fg">{SITE_CONFIG.fullName}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            {SITE_CONFIG.role} and Python developer. {SITE_CONFIG.tagline}
          </p>
          <div className="mt-5">
            <SocialLinks size="sm" />
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <h2 className="font-semibold text-fg">Sections</h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.navigate.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-muted hover:text-fg transition-colors">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-fg">Profiles</h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.work.map((l) => {
                const external = l.href.startsWith("http");
                return (
                  <li key={l.name}>
                    <a
                      href={l.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(l.href.endsWith(".pdf") ? { download: SITE_CONFIG.resumeFileName } : {})}
                      className="text-muted hover:text-fg transition-colors"
                    >
                      {l.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-semibold text-fg">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-muted">
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="break-all hover:text-fg">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                  WhatsApp {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                {SITE_CONFIG.location} · <LocalTime />
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <p>
            © {year} {SITE_CONFIG.fullName}
          </p>
          <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-fg">
            Built with Next.js, Tailwind CSS and Framer Motion
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
