import type { Metadata } from "next";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { Process } from "@/components/home/Process";
import { DraftNote, JsonLd, Pill } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/motion";
import { processStages } from "@/data/site";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How We Work | Software Development Process, Milestones & Reviews",
  description:
    "Our software development process: discovery, written specification, design approval, two-week sprint demos, testing, launch handover and ongoing development.",
  path: "/process",
  keywords: ["software development process", "agile software development company", "software project milestones"],
});

const collaboration = [
  {
    icon: "clock" as const,
    title: "Milestone reviews",
    body: "Each milestone ends with a working demo on staging and a written note of what changed.",
  },
  {
    icon: "doc" as const,
    title: "Scope changes",
    body: "New requirements are specified, estimated and scheduled. Nothing is silently added or dropped.",
  },
  {
    icon: "support" as const,
    title: "Communication",
    body: "One direct channel to the engineers, a shared ticket board and a sprint demo every two weeks.",
  },
  {
    icon: "shield" as const,
    title: "Acceptance criteria",
    body: "Every feature is agreed with testable acceptance criteria before it is built.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How we work", path: "/process" },
        ])}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "How we work" }]}
        eyebrow="How we work"
        index="P"
        title={
          <>
            A process you can see
            <br />
            <span className="text-copper">working at every stage.</span>
          </>
        }
        lead="Discovery, written spec, approved design, then two-week sprints on staging. Launch flows into ongoing development."
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone="copper" dot>
              8 stages
            </Pill>
            <Pill>Sprint demos every 2 weeks</Pill>
            <Pill>Shared ticket board</Pill>
          </div>
        }
      />

      <Process />

      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="label-mono text-copper">Collaboration</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">
              Feedback, scope and
              <br />
              decisions
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Projects usually fail on communication before code. Four mechanisms keep ours honest.
            </p>
            <DraftNote className="mt-7">
              Review windows, change pricing and escalation paths sit in the Project Engagement Policy; several remain [TO CONFIRM].
            </DraftNote>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {collaboration.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.07}>
                <div className="group h-full rounded-xl border border-line bg-surface/60 p-5 transition-all duration-400 hover:-translate-y-1 hover:border-copper/45">
                  <span className="inline-flex text-copper transition-transform duration-500 group-hover:-translate-y-1">
                    <Icon name={c.icon} size={22} />
                  </span>
                  <p className="mt-4 text-[15px] font-semibold">{c.title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="border-t border-line bg-surface-2/25">
        <p className="label-mono text-copper">Stage reference</p>
        <h2 className="mt-5 max-w-2xl text-[clamp(1.5rem,3vw,2.2rem)]">What you receive, and what we need from you</h2>
        <div className="scrollbar-none mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line-strong">
                {["Stage", "Duration", "You receive", "We need from you"].map((h) => (
                  <th key={h} className="label-mono py-3 pr-6 text-faint">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {processStages.map((s, i) => (
                <tr key={s.n} className="border-b border-line align-top transition-colors duration-300 hover:bg-surface">
                    <td className="py-4 pr-6">
                      <span className="font-mono text-[10px] text-copper">{s.n}</span>
                      <span className="mt-1 block text-[14px] font-semibold">{s.title}</span>
                    </td>
                    <td className="py-4 pr-6 font-mono text-[11px] text-muted">{s.duration}</td>
                    <td className="py-4 pr-6">
                      <ul className="space-y-1">
                        {s.outputs.map((o) => (
                          <li key={o} className="flex items-center gap-2 text-[13px] text-muted">
                            <Icon name="check" size={12} className="shrink-0 text-copper" />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-4 pr-6 text-[13px] leading-relaxed text-muted">
                      {[
                        "Access to the people who do the work",
                        "Approval of the written specification",
                        "Commercial sign-off and milestone schedule",
                        "Design approval, including edge-case screens",
                        "Attendance at the sprint demo and feedback",
                        "Acceptance testing against agreed criteria",
                        "Data, credentials and go-live window",
                        "A prioritised backlog each month",
                      ][i]}
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CtaStrip
        title="Ready to start with discovery?"
        body="A short discovery gives you a process map, functional spec and data model — useful even if you build elsewhere."
        primaryHref="/contact?service=Custom%20software%20development"
        primaryLabel="Request a project"
        secondaryHref="/ongoing-development"
        secondaryLabel="Ongoing development"
      />
    </>
  );
}
