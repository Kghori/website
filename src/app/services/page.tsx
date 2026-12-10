import type { Metadata } from "next";
import Link from "next/link";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, Pill, Tag } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { services } from "@/data/services";
import { work } from "@/data/work";
import { buildMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Software Development Services | CRM, ERP, Web, Mobile & Ongoing Support",
  description:
    "Eight focused software development services: custom software, web applications, CRM, ERP, mobile apps, SaaS product engineering, ongoing development and UI/UX design.",
  path: "/services",
  keywords: [
    "software development services",
    "custom software development",
    "CRM development services",
    "ERP development services",
    "software maintenance services",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          ...services.map((s) => serviceSchema(s)),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
        eyebrow="Services"
        index="S"
        title={
          <>
            Eight services. Each one backed by
            <br />
            <span className="text-copper">something we actually built.</span>
          </>
        }
        lead="Eight services we run repeatedly, each backed by a live system."
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            {["8 services", `${work.length} documented engagements`, "Milestone demos", "Ongoing retainers"].map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>
        }
      />

      <Section>
        <Stagger className="service-directory grid" step={0.05}>
          {services.map((s, i) => (
            <StaggerItem key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="service-tile group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-copper/45 hover:bg-surface"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex text-copper transition-transform duration-500 group-hover:-translate-y-1">
                    <Icon name={s.icon} size={26} />
                  </span>
                  <span className="font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-5 text-[19px] leading-tight">{s.name}</h2>
                <div className="mt-3">
                  <Pill tone={s.status === "active" ? "copper" : "muted"} dot={s.status === "active"}>
                    {s.statusLabel}
                  </Pill>
                </div>
                <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-muted">{s.summary}</p>
                {s.modules && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.modules.slice(0, 4).map((m) => (
                      <Tag key={m.name}>{m.name}</Tag>
                    ))}
                    {s.modules.length > 4 && <Tag>+{s.modules.length - 4}</Tag>}
                  </div>
                )}
                <span className="mt-6 inline-flex items-center gap-2 border-t border-line pt-4 text-[13.5px] font-medium text-copper">
                  Open service
                  <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="text-[clamp(1.6rem,3.2vw,2.4rem)]">
              How a service engagement
              <br />
              <span className="text-copper">actually runs.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              The same steps apply to a six-month ERP build and a monthly retainer.
            </p>
            <Link
              href="/process"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
            >
              See all eight stages
              <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { t: "Written scope first", d: "Spec and data model approved before code." },
              { t: "Staging every sprint", d: "Two-week increments on a URL you can click and review." },
              { t: "One team, long horizon", d: "The builders extend it — no support-desk hand-off." },
              { t: "Documented handover", d: "Schema, APIs, deployment steps and admin training." },
            ].map((r, i) => (
              <Reveal key={r.t} delay={i * 0.07}>
                <div className="h-full border-t border-line pt-4">
                  <p className="text-[14.5px] font-semibold">{r.t}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CtaStrip
        title="Not sure which service fits?"
        body="Describe the business problem. We will tell you which service fits, if any, and what a first milestone would contain."
        primaryHref="/contact"
        primaryLabel="Describe the problem"
        secondaryHref="/work"
        secondaryLabel="See the work"
      />
    </>
  );
}
