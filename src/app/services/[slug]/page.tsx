import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { Icon } from "@/components/ui/Icon";
import { DraftNote, JsonLd, Pill, Tag } from "@/components/ui/primitives";
import { DrawIcon, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { ZoomFrame } from "@/components/ui/motion-extras";
import { PreviewByKey, type PreviewKey } from "@/components/ui/Dashboards";
import { getService, services } from "@/data/services";
import { getWork, statusMeta, work } from "@/data/work";
import { processStages } from "@/data/site";
import { buildMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    keywords: service.seo.keywords,
  });
}

const previewFor: Record<string, PreviewKey> = {
  "crm-software-development": "crm",
  "erp-software-development": "erp",
  "mobile-application-development": "mobile",
  "saas-product-engineering": "portal",
  "web-application-development": "portal",
  "ongoing-development-support": "portal",
  "ui-ux-design": "crm",
  "custom-software-development": "erp",
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = work.filter((w) => service.relatedWork.includes(w.slug));
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          serviceSchema(service),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: service.name }]}
        eyebrow="Software service"
        index={String(services.findIndex((s) => s.slug === service.slug) + 1).padStart(2, "0")}
        title={service.name}
        lead={service.summary}
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone={service.status === "active" ? "copper" : "muted"} dot={service.status === "active"}>
              {service.statusLabel}
            </Pill>
            {service.stack.slice(0, 4).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        }
      />

      {/* Problems + capabilities */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="label-mono text-copper">The problem it solves</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">Why teams come to us for this</h2>
            <ul className="mt-7 space-y-4">
              {service.problems.map((p, i) => (
                <Reveal key={p} delay={i * 0.06}>
                  <li className="flex gap-4 border-t border-line pt-4">
                    <span className="font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[14.5px] leading-relaxed text-muted">{p}</span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <div className="mt-9 rounded-2xl border border-line bg-surface p-6">
              <p className="label-mono text-faint">Technology used</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <DraftNote className="mt-5">
                Reflects technologies used across engagements; confirm the exact production stack before publication.
              </DraftNote>
            </div>
          </div>

          <div>
            <p className="label-mono text-copper">Development capability</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">What we build</h2>
            <Stagger className="mt-7 grid gap-5 sm:grid-cols-2" step={0.07}>
              {service.capabilities.map((c) => (
                <StaggerItem key={c.title}>
                  <div className="group h-full rounded-xl border border-line bg-surface/60 p-5 transition-all duration-400 hover:-translate-y-1 hover:border-copper/45">
                    <span className="inline-flex text-copper">
                      <DrawIcon name={c.icon} size={22} />
                    </span>
                    <p className="mt-4 text-[14.5px] font-semibold">{c.title}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{c.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            {service.modules && (
              <div className="mt-8">
                <p className="label-mono text-copper">Modules included</p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {service.modules.map((m, i) => (
                    <Reveal key={m.name} delay={i * 0.04}>
                      <li className="flex gap-3 rounded-lg border border-line bg-surface/50 p-3.5">
                        <Icon name="check" size={14} className="mt-1 shrink-0 text-copper" />
                        <span>
                          <span className="block text-[13.5px] font-semibold">{m.name}</span>
                          <span className="mt-1 block text-[12.5px] leading-relaxed text-muted">{m.body}</span>
                        </span>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Interface preview */}
      <Section className="border-y border-line bg-surface-2/25">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <ZoomFrame from={1.05} lift={12}>
              <PreviewByKey name={previewFor[service.slug] ?? "portal"} />
            </ZoomFrame>
          </Reveal>
          <div>
            <p className="label-mono text-copper">Inside the product</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">
              Interfaces designed for daily use, not for screenshots
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Tables, filters, bulk actions, empty states and audit trails — the details that decide whether a team adopts the software.
            </p>
            <Link
              href="/services/ui-ux-design"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
            >
              UI/UX design service
              <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Related work */}
      {related.length > 0 && (
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-[clamp(1.5rem,3vw,2.2rem)]">Related work</h2>
            <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow">
              All projects
              <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.map((w, i) => {
              const meta = statusMeta[w.status];
              return (
                <Reveal key={w.slug} delay={i * 0.07}>
                  <Link
                    href={`/work/${w.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-line bg-surface/60 p-5 transition-all duration-400 hover:-translate-y-1 hover:border-copper/45"
                  >
                    <Pill tone={meta.tone} dot>
                      {meta.label}
                    </Pill>
                    <p className="mt-4 flex-1 font-display text-[16px] font-bold leading-snug tracking-[-0.02em]">
                      {w.title}
                    </p>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{w.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-2 border-t border-line pt-3.5 text-[13px] font-medium text-copper">
                      Case study
                      <Icon name="arrowUpRight" size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Section>
      )}

      {/* Process */}
      <Section className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label-mono text-copper">Delivery</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">What this engagement looks like week to week</h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              The same eight stages apply to every service, scaled to the size of the build.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {processStages.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.04}>
                <li className="flex gap-3.5 rounded-lg border border-line bg-surface/50 p-4">
                  <span className="font-mono text-[10px] text-copper">{s.n}</span>
                  <span>
                    <span className="block text-[14px] font-semibold">
                      {s.title} <span className="font-mono text-[10px] font-normal text-faint">· {s.duration}</span>
                    </span>
                    <span className="mt-1 block text-[12.5px] leading-relaxed text-muted">{s.body}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Cross links */}
      <Section className="pt-0">
        <div className="flex flex-wrap gap-2 border-t border-line pt-8">
          <span className="label-mono w-full text-faint">Other services</span>
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}`}
              className="rounded-full border border-line px-4 py-2 text-[13px] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-copper"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </Section>

      <CtaStrip
        title={service.cta.label}
        body={`Tell us about your ${service.name.toLowerCase()} project — current process, systems and blockers.`}
        primaryHref={`/contact?service=${encodeURIComponent(service.name)}`}
        primaryLabel="Send the requirement"
        secondaryHref={related[0] ? `/work/${related[0].slug}` : "/work"}
        secondaryLabel={related[0] ? "See related work" : "See the work"}
      />
    </>
  );
}
