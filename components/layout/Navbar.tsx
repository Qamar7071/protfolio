"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";

import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/lib/scroll";
import ThemeToggle from "@/components/ui/ThemeToggle";

const LINKS = NAV_LINKS.filter((l) => l.href !== "#home");

/* -------------------------------------------------------------------------- */
/*  NAVBAR — sticky, turns frosted once you scroll; sheet menu on phones.     */
/* -------------------------------------------------------------------------- */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* close the sheet first, then scroll: scrolling while it collapses gets cancelled */
  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToSection(href), 280);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-bg/80 backdrop-blur-xl border-b border-line" : "border-b border-transparent",
      )}
    >
      <nav className="container-custom flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
          <img
            src="/icon-192.png?v=5"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover ring-2 ring-line"
          />
          <span className="font-display text-[15px] font-semibold tracking-tight text-fg">
            {SITE_CONFIG.fullName}
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => {
            const on = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    on ? "text-fg bg-subtle" : "text-muted hover:text-fg",
                  )}
                >
                  {l.name}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={SITE_CONFIG.resumePage} className="btn-ghost hidden md:inline-flex">
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
          <a href="#contact" className="btn-primary hidden sm:inline-flex">
            Hire me
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-line bg-surface text-fg"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-t border-line bg-bg"
          >
            <ul className="container-custom py-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium",
                      active === l.href.slice(1) ? "bg-subtle text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {l.name}
                  </a>
                </li>
              ))}
              <li className="grid grid-cols-2 gap-2 pt-3 pb-2">
                <a href={SITE_CONFIG.resumePage} className="btn-secondary">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
                <a href="#contact" onClick={(e) => go(e, "#contact")} className="btn-primary">
                  Hire me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
