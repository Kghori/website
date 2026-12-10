import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { Icon } from "@/components/ui/Icon";
import { DraftNote, JsonLd, Pill, Tag } from "@/components/ui/primitives";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { ZoomFrame } from "@/components/ui/motion-extras";
import { PreviewByKey } from "@/components/ui/Dashboards";
import { getService } from "@/data/services";
import { getWork, statusMeta, work } from "@/data/work";
import { buildMetadata, breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) return {};
  return buildMetadata({
    title: item.seo.title,
    description: item.seo.description,
    path: `/work/${item.slug}`,
    keywords: [item.category, item.industry, statusMeta[item.status].label],
  });
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  const meta = statusMeta[item.status];
  const service = getService(item.relatedService);
  const related = work.filter((w) => w.slug !== item.slug && w.category === item.category).slice(0, 3);
  const moreRelated = related.length > 0 ? related : work.filter((w) => w.slug !== item.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: item.title, path: `/work/${item.slug}` },
          ]),
          softwareApplicationSchema({
            title: item.title,
            summary: item.summary,
            slug: item.slug,
            category: item.category,
            status: meta.label,
          }),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }, { name: item.category }]}
        eyebrow={`${item.category} · ${item.industry}`}
        title={item.title}
        lead={item.summary}
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone={meta.tone} dot>
              {meta.label}
            </Pill>
            <Pill>{item.category}</Pill>
            <Pill>{item.industry}</Pill>
          </div>
        }
      />

      {/* Interface + narrative */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <ZoomFrame from={1.05} lift={12}>
                <PreviewByKey name={item.preview} />
              </ZoomFrame>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
                >
                  Visit live product
                  <Icon name="external" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <p className="mt-5 font-mono text-[11px] leading-relaxed text-faint">
                  Public URL not published — client approval pending.
                </p>
              )}
            </div>
          </Reveal>

          <div>
            <div className="border-t border-line pt-6">
              <p className="label-mono text-copper">Business requirement</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.requirement}</p>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="label-mono text-copper">Our role</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.role}</p>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="label-mono text-copper">Development approach</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.approach}</p>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="label-mono text-copper">Verified outcomes</p>
              {item.outcome ? (
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.outcome}</p>
              ) : (
                <div className="mt-4">
                  <DraftNote>
                    [TO CONFIRM] — no metrics published without written client verification. Once approved, set <span className="text-muted">outcome</span>{" "}
                    in src/data/work.ts.
                  </DraftNote>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="label-mono text-copper">Technology stack</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>

            {service && (
              <Link
                href={`/services/${service.slug}`}
                className="group mt-8 flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-copper/45"
              >
                <span>
                  <span className="label-mono block text-faint">Delivered under</span>
                  <span className="mt-1.5 block font-display text-[16px] font-bold tracking-[-0.02em]">
                    {service.name}
                  </span>
                </span>
                <Icon
                  name="arrowUpRight"
                  size={18}
                  className="text-copper transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            )}
          </div>
        </div>
      </Section>

      {/* Scope + features */}
      <Section className="border-y border-line bg-surface-2/25">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[clamp(1.4rem,2.8vw,2rem)]">Scope of work</h2>
            <ol className="mt-6 space-y-3">
              {item.scope.map((s, i) => (
                <Reveal key={s} delay={i * 0.05}>
                  <li className="flex gap-4 rounded-lg border border-line bg-surface p-4">
                    <span className="font-mono text-[10px] text-copper">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[14px] leading-relaxed text-muted">{s}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-[clamp(1.4rem,2.8vw,2rem)]">Features delivered</h2>
            <Stagger className="mt-6 grid gap-2.5" step={0.05}>
              {item.features.map((f) => (
                <StaggerItem key={f}>
                  <div className="flex gap-3 rounded-lg border border-line bg-surface p-4">
                    <Icon name="check" size={15} className="mt-0.5 shrink-0 text-copper" />
                    <span className="text-[14px] leading-relaxed text-muted">{f}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            {item.modules && (
              <div className="mt-8">
                <p className="label-mono text-faint">Modules in this system</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.modules.map((m) => (
                    <Tag key={m}>{m}</Tag>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Status honesty panel */}
      <Section>
        <div className="grid gap-6 rounded-2xl border border-line bg-surface p-7 sm:p-9 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono text-copper">Project status</p>
            <h2 className="mt-4 text-[clamp(1.4rem,2.8vw,2rem)]">{meta.label}</h2>
          </div>
          <div className="space-y-4 text-[14.5px] leading-relaxed text-muted">
            {item.status === "active" && (
              <p>
                This project is being actively developed. It is not presented as a launched, generally available
                product, and no user counts, revenue figures or performance claims are made for it.
              </p>
            )}
            {item.status === "live" && (
              <p>This system is live in production and still being developed through the ticket board.</p>
            )}
            {item.status === "planned" && (
              <p>This is a planned initiative. Nothing has been built or committed yet.</p>
            )}
            <p>
              Interfaces are illustrative builds rendered in code. Verified screenshots replace them once approved.
            </p>
          </div>
        </div>
      </Section>

      {/* Related */}
      <Section className="pt-0">
        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-line pt-10">
          <h2 className="text-[clamp(1.4rem,2.8vw,2rem)]">More in {item.category}</h2>
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow">
            All projects
            <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {moreRelated.map((w, i) => {
            const m = statusMeta[w.status];
            return (
              <Reveal key={w.slug} delay={i * 0.07}>
                <Link
                  href={`/work/${w.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-line bg-surface/60 p-5 transition-all duration-400 hover:-translate-y-1 hover:border-copper/45"
                >
                  <Pill tone={m.tone}>{m.label}</Pill>
                  <p className="mt-4 flex-1 font-display text-[15.5px] font-bold leading-snug tracking-[-0.02em]">
                    {w.title}
                  </p>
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

      <CtaStrip
        title={service ? service.cta.label : "Discuss a similar build"}
        body={`Similar to ${item.title.toLowerCase()}? Tell us what differs — process, systems, users and what exists.`}
        primaryHref={`/contact?service=${encodeURIComponent(service?.name ?? "Custom software development")}&ref=${item.slug}`}
        primaryLabel="Send the requirement"
        secondaryHref={`/services/${service?.slug ?? "custom-software-development"}`}
        secondaryLabel={service ? `${service.name} service` : "Services"}
      />
    </>
  );
}
