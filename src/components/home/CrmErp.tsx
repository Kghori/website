"use client";

import Link from "next/link";
import { services } from "@/data/services";
import { CrmPreview, ErpPreview } from "@/components/ui/Dashboards";
import { ZoomFrame } from "@/components/ui/motion-extras";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Eyebrow, Pill } from "@/components/ui/primitives";

const crm = services.find((s) => s.slug === "crm-software-development")!;
const erp = services.find((s) => s.slug === "erp-software-development")!;

const shared = [
  {
    icon: "shield" as const,
    title: "Roles that match your org chart",
    body: "Record-level permissions, approvals and a change log.",
  },
  {
    icon: "data" as const,
    title: "One database, no parallel files",
    body: "Sales, purchase and operations read the same numbers.",
  },
  {
    icon: "web" as const,
    title: "Integrations where work already happens",
    body: "WhatsApp, email, payments, accounting and internal tools.",
  },
  {
    icon: "support" as const,
    title: "Built to be extended",
    body: "New fields, modules and screens without a rebuild.",
  },
];

function ModuleList({ modules, accent }: { modules: { name: string; body: string }[]; accent: string }) {
  return (
    <Stagger className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2" step={0.06}>
      {modules.map((m, i) => (
        <StaggerItem key={m.name} className="group flex gap-3 border-t border-line pt-3.5">
          <span className="mt-0.5 font-mono text-[10px]" style={{ color: accent }}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-[13.5px] font-semibold transition-colors duration-300 group-hover:text-copper">
              {m.name}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">{m.body}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function CrmErp() {
  return (
    <section id="crm-erp" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow index="02">CRM & ERP</Eyebrow>
            <h2 className="mt-5 max-w-3xl text-[clamp(1.9rem,4.4vw,3.3rem)]">
              The systems a business actually runs on — <span className="text-copper">shaped around your process.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:pb-3">
            Licensed tools charge per seat for features you never open. We build the modules you need, on one database.
          </p>
        </div>

        {/* Stacked cards */}
        <div className="relative mt-14">
          {/* CRM */}
          <div className="lg:sticky lg:top-[94px] z-10 mb-8">
            <Reveal y={26}>
              <article className="case-study panel overflow-hidden rounded-2xl">
                <div className="grid lg:grid-cols-[1fr_1.05fr]">
                  <div className="case-copy border-b border-line p-7 sm:p-9 lg:border-b-0 lg:border-r">
                    <div className="flex flex-wrap items-center gap-3">
                      <Pill tone="teal" dot>
                        Live in production
                      </Pill>
                      <span className="label-mono text-faint">CRM · B2B sales</span>
                    </div>
                    <h3 className="mt-5 text-[clamp(1.5rem,2.8vw,2.15rem)]">Custom CRM development</h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                      Leads captured once, owned clearly and followed up on schedule — a pipeline managers can trust.
                    </p>
                    <ModuleList modules={crm.modules ?? []} accent="var(--c-copper)" />
                    <div className="mt-8 flex flex-wrap gap-3">
                      <ButtonLink href="/services/crm-software-development">CRM development detail</ButtonLink>
                      <ButtonLink href="/contact?service=CRM%20software%20development" variant="ghost">
                        {crm.cta.label}
                      </ButtonLink>
                    </div>
                  </div>
                  <div className="case-visual relative bg-surface-2/30 p-5 sm:p-7">
                    <ZoomFrame from={1.06} lift={12}>
                      <CrmPreview />
                    </ZoomFrame>
                    <Link
                      href="/work/crm-sales-suite"
                      className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
                    >
                      Open the CRM case study
                      <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          {/* ERP */}
          <div className="lg:sticky lg:top-[110px] z-20 mb-8">
            <Reveal y={26}>
              <article className="case-study panel overflow-hidden rounded-2xl">
                <div className="grid lg:grid-cols-[1.05fr_1fr]">
                  <div className="case-visual relative order-2 bg-surface-2/30 p-5 sm:p-7 lg:order-1">
                    <ZoomFrame from={1.06} lift={12}>
                      <ErpPreview />
                    </ZoomFrame>
                    <Link
                      href="/work/erp-distribution-core"
                      className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal underline-grow"
                    >
                      Open the ERP case study
                      <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                  <div className="case-copy order-1 border-b border-line p-7 sm:p-9 lg:order-2 lg:border-b-0 lg:border-l">
                    <div className="flex flex-wrap items-center gap-3">
                      <Pill tone="teal" dot>
                        Live in production
                      </Pill>
                      <span className="label-mono text-faint">ERP · Distribution</span>
                    </div>
                    <h3 className="mt-5 text-[clamp(1.5rem,2.8vw,2.15rem)]">Custom ERP development</h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                      Inventory, purchasing, sales and orders in one ledger, with approvals and an audit trail.
                    </p>
                    <ModuleList modules={erp.modules ?? []} accent="var(--c-teal)" />
                    <div className="mt-8 flex flex-wrap gap-3">
                      <ButtonLink href="/services/erp-software-development" variant="solid">
                        ERP development detail
                      </ButtonLink>
                      <ButtonLink href="/contact?service=ERP%20software%20development" variant="ghost">
                        {erp.cta.label}
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Shared foundation */}
          <div className="lg:sticky lg:top-[126px] z-30">
            <Reveal y={26}>
              <article className="foundation-panel panel rounded-2xl p-7 sm:p-9">
                <Eyebrow index="02.3">Common foundation</Eyebrow>
                <h3 className="mt-5 max-w-2xl text-[clamp(1.4rem,2.6vw,2rem)]">
                  What every CRM and ERP we build has in common
                </h3>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {shared.map((s, i) => (
                    <Reveal key={s.title} delay={i * 0.08}>
                      <div className="group h-full border-t border-line pt-4">
                        <span className="icon-hover inline-flex text-copper">
                          <Icon name={s.icon} size={22} />
                        </span>
                        <p className="mt-4 text-[14px] font-semibold">{s.title}</p>
                        <p className="mt-2 text-[13px] leading-relaxed text-muted">{s.body}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <p className="mt-8 font-mono text-[11px] leading-relaxed text-faint">
                  Existing CRM or ERP? We also take over and extend systems built by someone else.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
