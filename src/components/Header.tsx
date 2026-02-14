"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { profile } from "@/content/profile";
import { withBasePath } from "@/lib/basePath";
import { Command, ArrowUpRight } from "lucide-react";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all",
        scrolled ? "bg-surface/70 backdrop-blur border-b border-ink/10" : "",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a
          href="#top"
          className="group inline-flex items-baseline gap-3 text-ink"
        >
          <span className="text-sm font-semibold tracking-[-0.02em]">
            {profile.name}
          </span>
          <span className="hidden text-xs text-ink/60 md:inline">
            {profile.role}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-ink/70 transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-surface/60 px-3 py-2 text-xs font-medium text-ink/80 shadow-[0_1px_0_rgba(0,0,0,0.05)] transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            onClick={() => window.dispatchEvent(new Event("cmdk:open"))}
          >
            <Command className="h-4 w-4" />
            <span className="hidden sm:inline">Command</span>
            <span className="font-mono text-[11px] text-ink/55">K</span>
          </button>

          <a
            href={withBasePath(profile.resumeHref)}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-2 text-xs font-semibold text-surface shadow-[0_14px_40px_rgba(0,0,0,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            Resume
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
