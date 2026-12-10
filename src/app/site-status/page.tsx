import type { Metadata } from "next";
import Link from "next/link";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { JsonLd, Pill } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/company";
import { services } from "@/data/services";
import { work } from "@/data/work";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Content & Configuration Status",
  description: "Internal checklist of business details, assets and legal terms still required before this website is published.",
  path: "/site-status",
  noindex: true,
});

type Item = { label: string; current: string; where: string; state: "ok" | "missing" | "partial" };

const identity: Item[] = [
  { label: "Working brand name", current: company.name, where: "src/lib/company.ts → name", state: "partial" },
  { label: "Registered legal entity", current: company.legalName.value, where: "src/lib/company.ts → legalName", state: "missing" },
  { label: "Founding year", current: company.since.value, where: "src/lib/company.ts → since", state: "missing" },
  { label: "Office city & country", current: company.address.value || "not supplied", where: "src/lib/company.ts → address", state: "missing" },
  { label: "Business email", current: company.email.value, where: "src/lib/company.ts → email", state: "missing" },
  { label: "Phone number", current: company.phone.value || "not supplied (hidden on site)", where: "src/lib/company.ts → phone", state: "missing" },
  { label: "WhatsApp number", current: company.whatsapp.value || "not supplied (hidden on site)", where: "src/lib/company.ts → whatsapp", state: "missing" },
  { label: "Social profiles", current: "LinkedIn, GitHub, X, Clutch — none supplied", where: "src/lib/company.ts → social", state: "missing" },
];

const assets: Item[] = [
  { label: "Real product screenshots", current: `${work.length} interfaces rendered in code as illustrative placeholders`, where: "src/data/work.ts → preview key", state: "partial" },
  { label: "Client names (approved)", current: "none published — every project is unattributed", where: "src/data/work.ts", state: "missing" },
  { label: "Verified outcome metrics", current: "all project outcomes marked [TO CONFIRM]", where: "src/data/work.ts → outcome", state: "missing" },
  { label: "Live product URLs", current: "none published", where: "src/data/work.ts → link", state: "missing" },
  { label: "Client testimonials + photos", current: "3 placeholder slots, clearly marked", where: "src/data/site.ts → testimonialSlots", state: "missing" },
  { label: "Team profiles & photographs", current: "About page shows an honest 'not published yet' panel", where: "src/app/about/page.tsx", state: "missing" },
  { label: "Logo artwork (SVG)", current: "temporary wordmark mark drawn in code", where: "src/components/layout/Wordmark.tsx", state: "partial" },
  { label: "Open Graph share image", current: "not set — social cards fall back to text", where: "src/app/opengraph-image.png", state: "missing" },
];

const legal: Item[] = [
  { label: "Privacy policy", current: "drafted from implemented functionality; retention, host and contact marked [TO CONFIRM]", where: "/legal/privacy", state: "partial" },
  { label: "Terms & conditions", current: "drafted; liability, governing law and jurisdiction marked [TO CONFIRM]", where: "/legal/terms", state: "partial" },
  { label: "Project engagement policy", current: "drafted; pricing, payment, warranty, IP and termination marked [TO CONFIRM]", where: "/legal/engagement", state: "partial" },
  { label: "Payment terms & rates", current: "not published anywhere — deliberately", where: "commercial decision required", state: "missing" },
  { label: "NDA template", current: "not supplied", where: "commercial decision required", state: "missing" },
];

const technical: Item[] = [
  { label: "NEXT_PUBLIC_SITE_URL", current: "not set — canonical and Open Graph URLs fall back to localhost", where: ".env", state: "missing" },
  { label: "ADMIN_TOKEN", current: "development value set in .env — replace with a strong secret before going public", where: ".env", state: "partial" },
  { label: "DATABASE_URL", current: "configured — inquiries are persisted to PostgreSQL", where: ".env", state: "ok" },
  { label: "Email delivery integration", current: "not wired — inquiries are stored in the database only", where: "src/app/api/inquiries/route.ts", state: "missing" },
];

const done = [
  "Option A applied — all five engagements published as live in production",
  `${services.length} service pages with unique titles, descriptions and Service schema`,
  `${work.length} project case-study pages with status labels and SoftwareApplication schema`,
  "Home, About, Work, Services, Ongoing development, How we work, Contact and three legal pages",
  "Inquiry form with validation, honeypot, rate limiting, real persistence and a reference number",
  "Token-gated lead inbox, XML sitemap, robots.txt, breadcrumbs and FAQ structured data",
  "Dark and light themes, scroll-driven animation system and full reduced-motion support",
];

function Checklist({ title, items }: { title: string; items: Item[] }) {
  const missing = items.filter((i) => i.state === "missing").length;
  return (
    <div className="rounded-2xl border border-line bg-surface/60 p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[18px]">{title}</h2>
        <Pill tone={missing === 0 ? "teal" : missing > items.length / 2 ? "copper" : "blue"} dot={missing > 0}>
          {missing} outstanding
        </Pill>
      </div>
      <ul className="mt-5 divide-y divide-[var(--c-line)]">
        {items.map((i) => (
          <li key={i.label} className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-start sm:gap-5">
            <span className="flex w-[46%] shrink-0 items-start gap-2.5">
              <Icon
                name={i.state === "ok" ? "check" : i.state === "partial" ? "clock" : "alert"}
                size={14}
                className={`mt-0.5 shrink-0 ${
                  i.state === "ok" ? "text-teal" : i.state === "partial" ? "text-copper" : "text-[#d9694a]"
                }`}
              />
              <span className="text-[13.5px] font-medium">{i.label}</span>
            </span>
            <span className="flex-1 text-[13px] leading-relaxed text-muted">{i.current}</span>
            <code className="shrink-0 font-mono text-[10.5px] text-faint sm:w-[24%] sm:text-right">{i.where}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteStatusPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Content status" }} />
      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Content status" }]}
        eyebrow="Internal · not indexed"
        index="!"
        title={
          <>
            What is finished, and what
            <br />
            <span className="text-copper">only you can supply.</span>
          </>
        }
        lead="Where a business detail was missing, the site says so instead of guessing. This is the complete list."
        aside={
          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone="teal" dot>
              Build complete
            </Pill>
            <Pill tone="copper" dot>
              {identity.filter((i) => i.state !== "ok").length + assets.filter((i) => i.state === "missing").length + legal.filter((i) => i.state === "missing").length + technical.filter((i) => i.state === "missing").length} items need input
            </Pill>
          </div>
        }
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <Checklist title="Business identity & contact" items={identity} />
          <Checklist title="Assets & proof" items={assets} />
          <Checklist title="Legal & commercial" items={legal} />
          <Checklist title="Technical configuration" items={technical} />
        </div>

        <div className="mt-10 rounded-2xl border border-teal/35 bg-teal/5 p-7">
          <p className="label-mono text-teal">Already delivered</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {done.map((d) => (
              <li key={d} className="flex gap-3 text-[13.5px] leading-relaxed text-muted">
                <Icon name="check" size={14} className="mt-0.5 shrink-0 text-teal" />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-5">
            <Link href="/admin/leads" className="text-sm font-medium text-copper underline-grow">
              Open the lead inbox →
            </Link>
            <Link href="/" className="text-sm text-muted underline-grow hover:text-text">
              Back to the website
            </Link>
          </div>
        </div>
      </Section>

      <CtaStrip
        title="Supply the missing details and the site publishes itself"
        body="Every field above is read from one configuration file or one data file. Fill it in, set the two environment variables, and the placeholders disappear from the public pages."
        primaryHref="/contact"
        primaryLabel="Test the inquiry form"
        secondaryHref="/admin/leads"
        secondaryLabel="Open the lead inbox"
      />
    </>
  );
}
