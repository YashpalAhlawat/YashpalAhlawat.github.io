import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Chip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-3 py-1 text-xs font-medium text-ink backdrop-blur",
        className,
      )}
    >
      {children}
    </span>
  );
}

