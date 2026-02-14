"use client";

import { useEffect } from "react";

export function Background() {
  useEffect(() => {
    const root = document.documentElement;

    function onMove(e: PointerEvent) {
      const x = Math.round((e.clientX / window.innerWidth) * 1000) / 10;
      const y = Math.round((e.clientY / window.innerHeight) * 1000) / 10;
      root.style.setProperty("--mx", `${x}%`);
      root.style.setProperty("--my", `${y}%`);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-hero" />
      <div className="absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(1000px_600px_at_var(--mx,55%)_var(--my,20%),black,transparent)]">
        <div className="absolute inset-0 bg-spotlight" />
      </div>
      <div className="absolute inset-0 bg-grid opacity-[0.28]" />
      <div className="absolute inset-0 bg-noise opacity-[0.06] mix-blend-multiply dark:mix-blend-screen" />
    </div>
  );
}

