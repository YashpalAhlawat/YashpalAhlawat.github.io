"use client";

import type { ReactNode } from "react";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { CommandPalette, type CommandAction } from "@/components/CommandPalette";
import { profile } from "@/content/profile";
import { withBasePath } from "@/lib/basePath";

function copyToClipboard(text: string) {
  void navigator.clipboard?.writeText(text);
}

const actions: CommandAction[] = [
  { id: "go-work", label: "Go to: Selected work", hint: "#work", run: () => (window.location.hash = "#work") },
  { id: "go-exp", label: "Go to: Experience", hint: "#experience", run: () => (window.location.hash = "#experience") },
  { id: "go-skills", label: "Go to: Skills", hint: "#skills", run: () => (window.location.hash = "#skills") },
  { id: "go-awards", label: "Go to: Awards", hint: "#awards", run: () => (window.location.hash = "#awards") },
  { id: "go-contact", label: "Go to: Contact", hint: "#contact", run: () => (window.location.hash = "#contact") },
  { id: "copy-email", label: "Copy: Email", hint: profile.email, run: () => copyToClipboard(profile.email) },
  { id: "open-resume", label: "Open: Resume PDF", hint: "Download", run: () => window.open(withBasePath(profile.resumeHref), "_blank", "noopener,noreferrer") },
  ...profile.socials.filter((s) => !!s.href).map((s) => ({
    id: `open-${s.label.toLowerCase()}`,
    label: `Open: ${s.label}`,
    hint: "External",
    run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
  })),
];

export function AppChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Skip to content
      </a>
      <Background />
      <Header />
      <CommandPalette actions={actions} />
      {children}
    </>
  );
}
