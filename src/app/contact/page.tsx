import type { Metadata } from "next";
import { Suspense } from "react";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { DraftNote, JsonLd, Pill } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { visibleContacts, company } from "@/lib/company";
import { services } from "@/data/services";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Request a Project | Contact Our Software Development Team",
  description:
    "Start a software development inquiry: custom software, CRM, ERP, web and mobile applications, or ongoing development of an existing product.",
  path: "/contact",
  keywords: ["contact software development company", "request a software project", "hire developers for CRM ERP"],
});

const nextSteps = [
  { t: "An engineer reads it", d: "The first reply comes from an engineer, not a sales queue." },
  { t: "Questions, not a pitch", d: "We ask about your process, systems and users first." },
  { t: "A scoping call", d: "30–45 minutes to check fit on both sides." },
  { t: "A written proposal", d: "Scope, milestones, reviews and the ongoing option." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Request a project" }]}
        eyebrow="Request a project"
        title={
          <>
            Describe what needs <span className="text-copper">building.</span>
          </>
        }
        lead="New software, a new module, or an app that needs looking after. Send the requirement for a first read on scope."
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            {["CRM", "ERP", "Existing product", "Web & mobile"].map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <Suspense fallback={<div className="panel h-[520px] animate-pulse rounded-2xl" />}>
              <InquiryForm source="/contact" />
            </Suspense>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="label-mono text-faint">What happens next</p>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((s, i) => (
                  <li key={s.t} className="flex gap-3.5">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-copper/40 font-mono text-[10px] text-copper">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold">{s.t}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-surface p-6">
              <p className="label-mono text-faint">Direct</p>
              {visibleContacts.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {visibleContacts.map((c) => (
                    <li key={c.label}>
                      <a href={c.href} className="group flex items-center gap-2.5 text-sm text-muted hover:text-copper">
                        <Icon name={c.label === "Email" ? "mail" : "phone"} size={15} />
                        {c.value}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <DraftNote className="mt-4">
                  Email, phone and WhatsApp are not confirmed yet. Configure them in src/lib/company.ts before publishing.
                </DraftNote>
              )}
              <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-faint">
                {company.workingModel}
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-surface p-6">
              <p className="label-mono text-faint">Already know what you need?</p>
              <ul className="mt-4 grid gap-2">
                {services.slice(0, 6).map((s) => (
                  <li key={s.slug}>
                    <a
                      href={`/contact?service=${encodeURIComponent(s.name)}`}
                      className="group flex items-center justify-between gap-3 border-b border-line py-2 text-[13.5px] text-muted transition-colors last:border-0 hover:text-copper"
                    >
                      {s.name}
                      <Icon
                        name="arrowUpRight"
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <CtaStrip
        title="Prefer to read before you write?"
        body="The work index shows what we built, what each project does and how it was delivered."
        primaryHref="/work"
        primaryLabel="Browse the work"
        secondaryHref="/process"
        secondaryLabel="How we work"
      />
    </>
  );
}
