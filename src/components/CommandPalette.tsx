"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Search, CornerDownLeft } from "lucide-react";

export type CommandAction = {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette({ actions }: { actions: CommandAction[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return actions;
    return actions.filter((a) => a.label.toLowerCase().includes(s));
  }, [actions, q]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isK = e.key.toLowerCase() === "k";
      const isCmdK = isK && (e.metaKey || e.ctrlKey);

      if (isCmdK) {
        e.preventDefault();
        setOpen((v) => {
          const next = !v;
          if (next) {
            setQ("");
            setActive(0);
          }
          return next;
        });
        return;
      }
      if (!open) return;

      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((v) => Math.min(v + 1, Math.max(filtered.length - 1, 0)));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((v) => Math.max(v - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[active];
        if (item) item.run();
        setOpen(false);
        return;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, filtered, open]);

  useEffect(() => {
    function onOpen() {
      setQ("");
      setActive(0);
      setOpen(true);
    }
    function onClose() {
      setOpen(false);
    }
    window.addEventListener("cmdk:open", onOpen as EventListener);
    window.addEventListener("cmdk:close", onClose as EventListener);
    return () => {
      window.removeEventListener("cmdk:open", onOpen as EventListener);
      window.removeEventListener("cmdk:close", onClose as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-start bg-ink/25 px-5 pt-24 backdrop-blur-sm md:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-ink/12 bg-surface shadow-[0_40px_120px_rgba(0,0,0,0.28)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-ink/10 px-4 py-3">
          <Search className="h-4 w-4 text-ink/70" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search actions, sections, links..."
            className="w-full bg-transparent py-1 text-sm text-ink placeholder:text-ink/50 outline-none"
          />
          <kbd className="hidden items-center gap-1 rounded-md border border-ink/10 bg-ink/5 px-2 py-1 font-mono text-[11px] text-ink/70 md:inline-flex">
            <CornerDownLeft className="h-3 w-3" />
            Enter
          </kbd>
        </div>

        <div className="max-h-[50vh] overflow-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-10 text-center text-sm text-ink/60">
              No matches.
            </div>
          ) : (
            filtered.map((a, idx) => (
              <button
                key={a.id}
                type="button"
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm text-ink outline-none transition-colors",
                  idx === active
                    ? "bg-ink text-surface"
                    : "hover:bg-ink/6 focus-visible:bg-ink/6",
                )}
                onMouseEnter={() => setActive(idx)}
                onClick={() => {
                  a.run();
                  setOpen(false);
                }}
              >
                <span className="font-medium">{a.label}</span>
                {a.hint ? (
                  <span
                    className={cn(
                      "font-mono text-[11px]",
                      idx === active ? "text-surface/80" : "text-ink/55",
                    )}
                  >
                    {a.hint}
                  </span>
                ) : null}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-ink/10 px-4 py-2 text-xs text-ink/60">
          <span className="font-mono">Tip: ⌘K / Ctrl K</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}
