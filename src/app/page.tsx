import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { Headshot } from "@/components/Headshot";
import { withBasePath } from "@/lib/basePath";

export default function Home() {
  return (
    <main id="top" className="min-h-screen pt-24">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="py-10 md:py-16">
          <Reveal>
            <div className="inline-flex flex-wrap items-center gap-2">
              <Chip className="bg-surface/70">
                <Sparkles className="h-3.5 w-3.5 text-ink/70" />
                {profile.role}
              </Chip>
              <Chip className="bg-surface/70">{profile.location}</Chip>
              <Chip className="bg-surface/70 font-mono">⌘K</Chip>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-[-0.05em] text-ink md:mt-8 md:text-7xl">
              {profile.name}.
              <span className="block text-ink/65">{profile.tagline}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 grid gap-4 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <div className="space-y-3 text-pretty text-base leading-7 text-ink/75 md:text-lg md:leading-8">
                  {profile.summary.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface shadow-[0_18px_60px_rgba(0,0,0,0.22)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                  >
                    <Mail className="h-4 w-4" />
                    Contact
                  </a>
                  <a
                    href={withBasePath(profile.resumeHref)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/12 bg-surface/70 px-5 py-3 text-sm font-semibold text-ink shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent2/55"
                  >
                    Download resume
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-5">
                <Card className="p-5">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Headshot />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-ink">
                          {profile.name}
                        </div>
                        <div className="truncate font-mono text-xs text-ink/60">
                          {profile.role}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {profile.stats.map((s) => (
                      <div key={s.k} className="min-w-0">
                        <div className="font-mono text-[11px] tracking-[0.18em] text-ink/55">
                          {s.k.toUpperCase()}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-ink">
                          {s.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Section id="work" eyebrow="Selected" title="Work with leverage">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {[
            {
              title: "Agentic platform at New Relic",
              meta: "Leadership, architecture, execution",
              body: "Leading a 12-person team across ML, backend, and data science to build an agentic platform with strong reliability and operational discipline.",
              tags: ["Agentic systems", "Platform", "Leadership"],
            },
            {
              title: "AI search for MSP solutions",
              meta: "Freshworks · Freshservice",
              body: "Delivered AI-powered search capabilities, improving discoverability and adoption while keeping latency and quality in check at scale.",
              tags: ["Search", "AI", "Backend"],
            },
            {
              title: "Agent-to-agent communication",
              meta: "Freshworks",
              body: "Implemented skill-based agent-to-agent communication to accelerate resolution time (from ~24h to ~6h).",
              tags: ["Agents", "Orchestration", "Latency"],
            },
            {
              title: "Distributed inventory optimization",
              meta: "Blue Yonder",
              body: "Designed event-driven systems and data pipelines with observability (ELK) and optimized Airflow DAGs for scale and cost efficiency.",
              tags: ["Distributed systems", "Airflow", "Observability"],
            },
          ].map((p) => (
            <Reveal key={p.title}>
              <Card>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink md:text-xl">
                      {p.title}
                    </h3>
                    <div className="mt-1 font-mono text-xs text-ink/55">
                      {p.meta}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-ink/75 md:text-[15px]">
                  {p.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Chip key={t} className="bg-ink/4">
                      {t}
                    </Chip>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Timeline" title="Experience">
        <Reveal>
          <Timeline items={profile.experience} />
        </Reveal>
      </Section>

      <Section id="skills" eyebrow="Stack" title="Skills">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {Object.entries(profile.skills).map(([group, items]) => (
            <Reveal key={group}>
              <Card>
                <div className="font-mono text-xs tracking-[0.22em] text-ink/60">
                  {group.toUpperCase()}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <Chip key={s} className="bg-ink/4">
                      {s}
                    </Chip>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="awards" eyebrow="Recognition" title="Awards">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {profile.awards.map((a) => (
            <Reveal key={`${a.org}-${a.title}`}>
              <Card>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold text-ink">
                      {a.title}
                    </div>
                    <div className="mt-1 text-sm text-ink/70">{a.org}</div>
                  </div>
                  <div className="shrink-0 font-mono text-xs text-ink/55">
                    {a.date}
                  </div>
                </div>
                {a.note ? (
                  <p className="mt-4 text-sm leading-6 text-ink/75">{a.note}</p>
                ) : null}
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Let’s build" title="Contact">
        <Reveal>
          <Card>
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <div className="text-pretty text-lg font-semibold tracking-[-0.03em] text-ink md:text-2xl">
                  Want to collaborate on platform engineering, agentic systems,
                  or backend architecture?
                </div>
                <div className="mt-3 text-sm leading-6 text-ink/75 md:text-base">
                  Email me at{" "}
                  <a
                    className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink/55"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                  .
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="flex flex-col gap-2">
                  {profile.socials.filter((s) => !!s.href).length === 0 ? (
                    <div className="rounded-xl border border-ink/12 bg-ink/4 px-4 py-3 text-sm text-ink/70">
                      Add LinkedIn/GitHub in{" "}
                      <span className="font-mono">src/content/profile.ts</span>.
                    </div>
                  ) : (
                    profile.socials
                      .filter((s) => !!s.href)
                      .map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-between gap-3 rounded-xl border border-ink/12 bg-ink/4 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink/6"
                        >
                          {s.label}
                          <ArrowUpRight className="h-4 w-4 text-ink/70" />
                        </a>
                      ))
                  )}
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </Section>

      <footer className="py-10">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-8 text-sm text-ink/60 md:flex-row md:items-center">
            <div className="font-mono">
              © {new Date().getFullYear()} {profile.name}
            </div>
            <div className="font-mono">
              Built with Next.js + Tailwind. Press ⌘K.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
