import type { Metadata } from "next";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { OngoingSection } from "@/components/home/OngoingSection";
import { TicketBoard } from "@/components/ongoing/TicketBoard";
import { DraftNote, JsonLd, Pill } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Ongoing Software Development & Application Maintenance | Long-Term Partner",
  description:
    "Continuous development for software already in production: ticket management, new features and modules, bug fixing, performance work, maintenance and codebase takeover.",
  path: "/ongoing-development",
  keywords: [
    "ongoing software development",
    "application maintenance and support",
    "software maintenance services",
    "software enhancement services",
    "development support",
    "long-term software development partner",
    "dedicated development team",
  ],
});

const lifecycle = [
  { n: "01", t: "Intake", d: "You raise it on the shared board: bug, change or new module." },
  { n: "02", t: "Triage", d: "We confirm it, reproduce defects and flag anything affecting live data." },
  { n: "03", t: "Prioritise", d: "Priority is set together each month, by business impact." },
  { n: "04", t: "Estimate", d: "Days or points, with what is included and what is not." },
  { n: "05", t: "Build & test", d: "Developed against the existing architecture, with a regression test for every fix." },
  { n: "06", t: "Review & release", d: "Your acceptance pass on staging, then a scheduled release with rollback available." },
];

const cadence = [
  { when: "Daily", items: ["Error tracking review", "Deployment status", "Board movement"] },
  { when: "Weekly", items: ["Backlog grooming", "Backups verified", "Staging release"] },
  { when: "Monthly", items: ["Priority review call", "Dependency updates", "Performance report", "Usage and cost review"] },
  { when: "Quarterly", items: ["Technical debt plan", "Security review", "Roadmap refresh", "Infrastructure right-sizing"] },
];

const extend = [
  "The current system mostly works but is missing modules",
  "Your process has changed and the software has not",
  "Performance or stability problems have a traceable cause",
  "Nobody has owned the codebase for a while",
];

const rebuild = [
  "The data model cannot support what the business now does",
  "Every change risks breaking unrelated features",
  "The stack is unsupported and cannot be patched safely",
  "Maintaining it costs more than replacing it — measured, not guessed",
];

export default function OngoingDevelopmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Ongoing development", path: "/ongoing-development" },
        ])}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Ongoing development" }]}
        eyebrow="Ongoing development"
        index="O"
        title={
          <>
            Your product keeps changing.
            <br />
            <span className="text-copper">So does the software.</span>
          </>
        }
        lead="Tickets, new modules, performance and product decisions on live systems — handled by engineers who know them."
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone="copper" dot>
              Standing ticket board
            </Pill>
            <Pill>Monthly priority review</Pill>
            <Pill>Codebase takeover</Pill>
          </div>
        }
      />

      <OngoingSection />

      <Section className="border-t border-line">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-mono text-copper">Ticket lifecycle</p>
            <h2 className="mt-5 max-w-xl text-[clamp(1.5rem,3vw,2.2rem)]">
              How a request becomes a release
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-muted">
            One board, visible any time. The sample below shows how the workflow runs.
          </p>
        </div>

        <div className="mt-9">
          <TicketBoard />
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lifecycle.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <li className="h-full border-t border-line pt-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-copper">{s.n}</span>
                  <p className="text-[14.5px] font-semibold">{s.t}</p>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="border-y border-line bg-surface-2/25">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="label-mono text-copper">Maintenance cadence</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">
              What we check, and how often
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Scheduled, not reactive. These reviews run even when nothing looks broken.
            </p>
            <DraftNote className="mt-7">
              Response times, uptime and support hours are commercial terms marked [TO CONFIRM] in the engagement policy.
            </DraftNote>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {cadence.map((c, i) => (
              <Reveal key={c.when} delay={i * 0.07}>
                <div className="h-full rounded-xl border border-line bg-surface p-5">
                  <p className="label-mono text-copper">{c.when}</p>
                  <ul className="mt-4 space-y-2.5">
                    {c.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[13.5px] text-muted">
                        <Icon name="check" size={13} className="shrink-0 text-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-teal/35 bg-teal/5 p-7">
            <p className="label-mono text-teal">Extend what you have</p>
            <h2 className="mt-4 text-[clamp(1.3rem,2.6vw,1.9rem)]">Usually the right answer</h2>
            <ul className="mt-6 space-y-3">
              {extend.map((t) => (
                <li key={t} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-teal" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="label-mono text-copper">Rebuild instead</p>
            <h2 className="mt-4 text-[clamp(1.3rem,2.6vw,1.9rem)]">Sometimes the honest answer</h2>
            <ul className="mt-6 space-y-3">
              {rebuild.map((t) => (
                <li key={t} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                  <Icon name="alert" size={15} className="mt-0.5 shrink-0 text-copper" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-[13.5px] leading-relaxed text-muted">
              If an audit shows a rebuild is cheaper than three more years of maintenance, we say so and plan the migration.
            </p>
          </div>
        </div>
      </Section>

      <CtaStrip
        title="Have an existing product that needs looking after?"
        body="Send your stack, what is breaking and what you want next. We start with an audit and written findings."
        primaryHref="/contact?service=Ongoing%20development%20and%20maintenance"
        primaryLabel="Request a codebase audit"
        secondaryHref="/work/legacy-takeover-retainer"
        secondaryLabel="See a takeover"
      />
    </>
  );
}
