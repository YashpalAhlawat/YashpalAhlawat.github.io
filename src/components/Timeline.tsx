import { Experience } from "@/content/profile";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";

export function Timeline({ items }: { items: Experience[] }) {
  return (
    <div className="grid gap-4 md:gap-5">
      {items.map((e) => (
        <Card key={`${e.company}-${e.start}-${e.title}`} className="p-0">
          <div className="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between md:gap-8">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-ink md:text-lg">
                  {e.title}
                </h3>
                <Chip className="bg-ink/4">{e.company}</Chip>
              </div>
              <div className="mt-1 text-sm text-ink/65">{e.location}</div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-ink/80">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="shrink-0">
              <div className="inline-flex items-center rounded-full border border-ink/10 bg-ink/4 px-3 py-1 font-mono text-xs text-ink/75">
                {e.start}{" "}
                <span className="mx-2 text-ink/40" aria-hidden>
                  →
                </span>{" "}
                {e.end}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

