"use client";

import { useState } from "react";
import Image from "next/image";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/basePath";

export function Headshot({ className }: { className?: string }) {
  const [ok, setOk] = useState(true);

  if (!ok) {
    return (
      <div
        className={cn(
          "grid h-11 w-11 place-items-center rounded-2xl bg-[radial-gradient(120%_120%_at_30%_10%,rgba(33,230,193,0.55),rgba(89,167,255,0.35),rgba(255,255,255,0.08))] text-sm font-semibold text-ink shadow-[0_18px_50px_rgba(0,0,0,0.15)]",
          className,
        )}
        aria-label={`${profile.name} avatar`}
      >
        YA
      </div>
    );
  }

  return (
    // If /public/headshot.jpg exists it will render; otherwise we fall back to initials.
    <Image
      src={withBasePath("/headshot.jpg")}
      alt={`${profile.name} headshot`}
      width={44}
      height={44}
      className={cn(
        "h-11 w-11 rounded-2xl object-cover shadow-[0_18px_50px_rgba(0,0,0,0.15)]",
        className,
      )}
      onError={() => setOk(false)}
      priority
    />
  );
}
