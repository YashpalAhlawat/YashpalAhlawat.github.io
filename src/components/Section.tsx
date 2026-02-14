import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Section({
  id,
  title,
  eyebrow,
  className,
  children,
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-14 md:py-20", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="mb-8 md:mb-10">
          {eyebrow ? (
            <div className="mb-3 font-mono text-xs tracking-[0.24em] text-ink/70">
              {eyebrow}
            </div>
          ) : null}
          <h2 className="text-pretty text-2xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

