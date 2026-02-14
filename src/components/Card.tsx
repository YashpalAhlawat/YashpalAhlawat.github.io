import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-ink/10 bg-surface/70 p-5 shadow-[0_1px_0_0_rgba(0,0,0,0.06)] backdrop-blur transition-transform duration-300 hover:-translate-y-0.5",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent2/15 blur-3xl" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

