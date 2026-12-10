import type { Metadata } from "next";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { WorkFilter } from "@/components/work/WorkFilter";
import { DraftNote, JsonLd, Pill } from "@/components/ui/primitives";
import { statusMeta, work } from "@/data/work";
import { buildMetadata, breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Software Development Projects | CRM, ERP & Web Application Portfolio",
  description:
    "Documented software development projects: custom CRM and ERP builds, web applications, mobile field apps and ongoing development retainers — each with its real status.",
  path: "/work",
  keywords: [
    "CRM development project",
    "ERP development project",
    "web application development portfolio",
    "software development case studies",
  ],
});

export default function WorkPage() {
  const counts = work.reduce<Record<string, number>>((acc, w) => {
    acc[w.status] = (acc[w.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
          ...work.map((w) =>
            softwareApplicationSchema({
              title: w.title,
              summary: w.summary,
              slug: w.slug,
              category: w.category,
              status: statusMeta[w.status].label,
            }),
          ),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Work" }]}
        eyebrow="Work index"
        index="W"
        title={
          <>
            Live projects across
            <br />
            <span className="text-copper">CRM, ERP, web and mobile.</span>
          </>
        }
        lead="Five engagements, all in production and still being developed. Filter by category or industry."
        aside={
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {Object.entries(counts).map(([status, count]) => (
                <Pill key={status} tone={statusMeta[status as keyof typeof statusMeta].tone} dot>
                  {count} · {statusMeta[status as keyof typeof statusMeta].label}
                </Pill>
              ))}
            </div>
            <DraftNote className="mt-5">
              Client names, URLs, verified metrics and screenshots publish only after approval. Pending fields are marked [TO CONFIRM].
            </DraftNote>
          </div>
        }
      />

      <Section>
        <WorkFilter />
      </Section>

      <CtaStrip
        title="Something here looks like your problem?"
        body="Tell us which project is closest to what you need, and what is different about your situation."
        primaryHref="/contact"
        primaryLabel="Start from a project"
        secondaryHref="/services"
        secondaryLabel="Browse services"
      />
    </>
  );
}
