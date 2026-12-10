import type { Metadata } from "next";
import Link from "next/link";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { DraftNote, JsonLd, Marquee, Pill, Tag } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { DrawIcon, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { company } from "@/lib/company";
import { technologies } from "@/data/site";
import { services } from "@/data/services";
import { work } from "@/data/work";
import { buildMetadata, breadcrumbSchema, organizationSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About | Software Engineering Team for CRM & ERP Products",
  description:
    "Who we are, what we build and who we help: a software development company for CRM, ERP, web and mobile applications.",
  path: "/about",
  keywords: ["about software development company", "software engineering partner", "long-term software development team"],
});

const principles = [
  {
    icon: "core" as const,
    t: "Say the difficult thing early",
    d: "If a requirement is a bad idea, or we are not the right team, you hear it in the first week.",
  },
  {
    icon: "doc" as const,
    t: "Write it down",
    d: "Specs, decisions and handover documents, so the system is not trapped in one person's head.",
  },
  {
    icon: "shield" as const,
    t: "Ship in small steps",
    d: "Changes go live in small releases that can be rolled back.",
  },
  {
    icon: "support" as const,
    t: "Hand over everything",
    d: "Repositories, infrastructure, documentation and training belong to you.",
  },
];

const whatWeDo = [
  { icon: "core" as const, title: "Custom software", body: "Built around your process, from written spec to handover." },
  { icon: "crm" as const, title: "CRM and ERP", body: "Leads, pipeline, inventory, orders and reporting in one system." },
  { icon: "web" as const, title: "Web and mobile apps", body: "Portals, internal tools and field apps on one backend." },
  { icon: "support" as const, title: "Ongoing development", body: "Tickets, new modules, fixes and performance after launch." },
];

const stackGroups = [
  { g: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { g: "Backend", items: ["Node.js", "Python", "FastAPI", "REST APIs", "Webhooks"] },
  { g: "Data", items: ["PostgreSQL", "Drizzle ORM", "Redis", "Data migration"] },
  { g: "Delivery", items: ["Docker", "CI/CD", "Monitoring", "Error tracking", "AWS"] },
  { g: "Mobile", items: ["React Native", "Flutter", "Offline sync", "Store release"] },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          organizationSchema(),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
        eyebrow="About"
        index="A"
        title={
          <>
            A software development company
            <br />
            <span className="text-copper">that stays with your product.</span>
          </>
        }
        lead={company.positioning}
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone="copper" dot>
              {services.length} services
            </Pill>
            <Pill>{work.length} documented engagements</Pill>
            <Pill>Remote-first delivery</Pill>
          </div>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="label-mono text-copper">Who we are</p>
            <h2 className="mt-5 text-[clamp(1.6rem,3.2vw,2.4rem)]">
              Software that keeps working after launch
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted">
              <p>
                {company.name} is a software development company. We build CRM, ERP, web and mobile applications for
                startups, SMEs, established businesses and product companies. We write the requirements down, deliver
                in reviewable steps, and keep developing the product after launch.
              </p>
              <p>
                Our purpose is that software keeps working as the business changes — so clients own a system they can
                rely on, with a team that stays with it.
              </p>
            </div>
            <div className="mt-8">
              <DraftNote>
                Founding year, legal entity, location and team profiles are not supplied. Nothing is invented — confirm them in src/lib/company.ts.
              </DraftNote>
            </div>
          </div>

          <div className="space-y-5">
            {whatWeDo.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.07}>
                <div className="group flex gap-4 rounded-xl border border-line bg-surface/60 p-5 transition-all duration-400 hover:-translate-y-1 hover:border-copper/45">
                  <span className="mt-0.5 inline-flex text-copper">
                    <DrawIcon name={d.icon} size={22} />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold">{d.title}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{d.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="border-y border-line bg-surface-2/25">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label-mono text-copper">Working principles</p>
            <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)]">What we hold ourselves to</h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              The rules we want clients to test us against.
            </p>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2" step={0.07}>
            {principles.map((p) => (
              <StaggerItem key={p.t}>
                <div className="group h-full rounded-xl border border-line bg-surface p-5 transition-all duration-400 hover:-translate-y-1 hover:border-copper/45">
                  <span className="inline-flex text-copper transition-transform duration-500 group-hover:-translate-y-1">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <p className="mt-4 text-[15px] font-semibold">{p.t}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{p.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <p className="label-mono text-copper">Technologies & capabilities</p>
        <h2 className="mt-5 max-w-2xl text-[clamp(1.5rem,3vw,2.2rem)]">What the work is built with</h2>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((g, i) => (
            <Reveal key={g.g} delay={i * 0.05}>
              <div className="h-full border-t border-line pt-4">
                <p className="text-[14.5px] font-semibold">{g.g}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 border-y border-line py-4">
          <Marquee items={technologies} reverse slow />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="label-mono text-copper">Who we work with</p>
            <ul className="mt-5 space-y-3">
              {company.audiences.map((a) => (
                <li key={a} className="flex gap-3 text-[14.5px] text-muted">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-copper" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-[13.5px] leading-relaxed text-muted">
              {company.workingModel}
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-line-strong bg-surface-2/40 p-7">
            <p className="label-mono text-faint">Team</p>
            <h2 className="mt-4 text-[clamp(1.3rem,2.6vw,1.8rem)]">Team profiles are not published yet</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              No stock portraits or invented roles. Real names, photos and roles appear here once the team approves.
            </p>
            <ul className="mt-5 space-y-2">
              {["Name, role and photograph (with consent)", "Systems and modules they have delivered", "Technical focus areas", "How to reach them during an engagement"].map((t) => (
                <li key={t} className="flex gap-2.5 font-mono text-[11px] leading-relaxed text-faint">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-copper" />
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/site-status" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow">
              See the full content checklist
              <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Section>

      <CtaStrip
        title="Want to know how we would approach your system?"
        body="Describe the product, the process it supports and what is not working. An engineer replies with a first read."
        primaryHref="/contact"
        primaryLabel="Request a project"
        secondaryHref="/work"
        secondaryLabel="See the work"
      />
    </>
  );
}
