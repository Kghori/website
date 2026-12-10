import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaStrip, PageHeader, Section } from "@/components/layout/PageShell";
import { DraftNote, JsonLd } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/company";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "todo"; text: string };

type DocSection = { heading: string; blocks: Block[] };

type Doc = {
  slug: "terms" | "privacy" | "engagement";
  title: string;
  navTitle: string;
  intro: string;
  eyebrow: string;
  meta: { title: string; description: string };
  sections: DocSection[];
};

const TODO = "[TO CONFIRM]";

const docs: Doc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    navTitle: "Privacy Policy",
    eyebrow: "Legal · Privacy",
    intro:
      "What this website collects, why, and where it goes. It describes the functionality actually implemented; anything not yet decided is marked [TO CONFIRM].",
    meta: {
      title: "Privacy Policy | How Inquiry Data Is Handled",
      description:
        "Privacy policy covering the data collected by the project inquiry form, browser-stored theme preference, font loading and retention terms.",
    },
    sections: [
      {
        heading: "What this website collects",
        blocks: [
          {
            kind: "p",
            text: "The only personal data collected from visitors is what you submit through the inquiry form:",
          },
          {
            kind: "list",
            items: [
              "Name, business email address, and — optionally — company name and phone/WhatsApp number",
              "The service you selected, budget range, desired timeline and your project description",
              "Your consent confirmation, the page you submitted from, and a timestamp",
            ],
          },
          {
            kind: "p",
            text: "Submissions are stored in our PostgreSQL database so an engineer can respond. They are not sent to marketing platforms, data brokers or ad networks.",
          },
        ],
      },
      {
        heading: "Browser-stored preferences",
        blocks: [
          {
            kind: "p",
            text: "Your light or dark theme choice is stored in your browser's local storage. It never leaves your device.",
          },
        ],
      },
      {
        heading: "Third-party requests",
        blocks: [
          {
            kind: "list",
            items: [
              "Web fonts (Manrope, Inter) are served from this website. No request is made to Google Fonts.",
              "No analytics, advertising, tracking pixels or social media scripts are loaded on this website.",
              "No cookies are set by this website for tracking or advertising purposes.",
            ],
          },
          {
            kind: "todo",
            text: `If analytics, CRM or newsletter tools are added later, they must be documented here. Currently: none. Hosting provider and its data-processing terms: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Why we process it and on what basis",
        blocks: [
          {
            kind: "p",
            text: "Inquiry data is processed to respond to your request and assess a potential project. The basis is your consent (the form checkbox) and our legitimate interest in replying.",
          },
        ],
      },
      {
        heading: "Retention",
        blocks: [
          {
            kind: "todo",
            text: `Inquiries are kept as long as needed to respond and, if an engagement follows, for its duration plus any statutory period. Exact retention period: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Your rights",
        blocks: [
          {
            kind: "p",
            text: "You can ask for a copy of your data, corrections, or deletion. We action this by amending or removing the record.",
          },
          {
            kind: "todo",
            text: `Contact address for privacy requests: ${
              company.email.confirmed ? company.email.value : `${TODO} (business email not yet configured)`
            }. Response timeframe and any supervisory authority details: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Security",
        blocks: [
          {
            kind: "list",
            items: [
              "Inquiry submissions are sent over HTTPS and stored server-side; no secrets or credentials are exposed to the browser.",
              "Access to the stored inquiry list is restricted by a server-side token and is not publicly reachable.",
              "The form is rate-limited and includes an automated-submission trap to reduce spam entries.",
            ],
          },
          {
            kind: "todo",
            text: `Encryption at rest, backup policy, hosting region and internal access controls: ${TODO}.`,
          },
        ],
      },
      {
        heading: "International transfers",
        blocks: [
          {
            kind: "todo",
            text: `Where inquiry data is stored geographically, and whether it is transferred across borders: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Children",
        blocks: [
          { kind: "p", text: "This website is directed at businesses and is not intended for children." },
        ],
      },
      {
        heading: "Changes to this policy",
        blocks: [
          {
            kind: "todo",
            text: `If this policy changes, this page is updated. Last updated: ${TODO}. Policy owner: ${TODO}.`,
          },
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    navTitle: "Terms & Conditions",
    eyebrow: "Legal · Terms",
    intro:
      "These terms cover use of this website only. Commercial terms are in the Project Engagement Policy and the agreement signed for each project.",
    meta: {
      title: "Terms & Conditions | Website Use",
      description: "Terms and conditions governing use of this website, its content, project status labels and limitations.",
    },
    sections: [
      {
        heading: "Use of this website",
        blocks: [
          {
            kind: "p",
            text: `This website is operated by ${company.legalName.confirmed ? company.legalName.value : `${company.name} ${TODO}`} and is provided to describe our services and receive project inquiries.`,
          },
          {
            kind: "p",
            text: "You may read and share pages for business evaluation. You may not scrape at volume, republish, or present the content as your own.",
          },
        ],
      },
      {
        heading: "Accuracy of content and project status",
        blocks: [
          {
            kind: "p",
            text: "Service descriptions, project entries and interfaces carry a status label: live in production, and identified as a client or internal product.",
          },
          {
            kind: "list",
            items: [
              "Interfaces on project and service pages are illustrative builds rendered in code. They are not a specific client's screens unless a real screenshot is used and credited.",
              "Outcomes, metrics, client names and links that the client has not verified are marked [TO CONFIRM] or omitted.",
              "No performance or business-result claims are made unless the client has verified them in writing.",
            ],
          },
        ],
      },
      {
        heading: "No professional advice",
        blocks: [
          {
            kind: "p",
            text: "This website describes our engineering practice. It is not legal, financial, medical or business advice.",
          },
        ],
      },
      {
        heading: "Inquiries submitted through this website",
        blocks: [
          {
            kind: "p",
            text: "Submitting the inquiry form does not create a contract or reserve a delivery slot. An engagement begins when a written agreement is signed.",
          },
          {
            kind: "p",
            text: "By submitting the form you confirm the information is accurate and that we may contact you, as described in the Privacy Policy.",
          },
        ],
      },
      {
        heading: "Intellectual property",
        blocks: [
          {
            kind: "p",
            text: "The design, text, illustrations, icons and interface components on this website belong to the operator. Ownership of client deliverables is set out in the Project Engagement Policy and the project agreement.",
          },
        ],
      },
      {
        heading: "Liability, governing law and disputes",
        blocks: [
          {
            kind: "todo",
            text: `Limitation of liability, exclusion clauses, governing law, jurisdiction and dispute-resolution mechanism have not been confirmed and must be drafted by a qualified adviser before this site is published commercially: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Availability",
        blocks: [
          {
            kind: "p",
            text: "We aim to keep this website available, but do not guarantee uninterrupted access. Pages may change or be withdrawn without notice.",
          },
        ],
      },
      {
        heading: "Changes and contact",
        blocks: [
          {
            kind: "todo",
            text: `Last updated: ${TODO}. Registered entity, registration number and contact address for legal notices: ${TODO}.`,
          },
        ],
      },
    ],
  },
  {
    slug: "engagement",
    title: "Project Engagement Policy",
    navTitle: "Engagement Policy",
    eyebrow: "Legal · Engagement",
    intro:
      "How a development engagement is structured, reviewed and closed. Where a term is commercial and has not yet been confirmed, it is marked [TO CONFIRM] rather than invented.",
    meta: {
      title: "Project Engagement Policy | Scope, Milestones & Ongoing Development",
      description:
        "How development engagements are structured: scope and specification, milestones and reviews, change requests, handover, ongoing retainers and terms still to be confirmed.",
    },
    sections: [
      {
        heading: "Scope and specification",
        blocks: [
          {
            kind: "p",
            text: "Every engagement begins with a written functional specification: process map, data model, screen list, module sequence and acceptance criteria. Development is estimated and scheduled against that document.",
          },
          {
            kind: "p",
            text: "Work not in the approved specification is not assumed to be included.",
          },
        ],
      },
      {
        heading: "Milestones and review points",
        blocks: [
          {
            kind: "list",
            items: [
              "Delivery runs in two-week sprints against a staging environment you can access.",
              "Each milestone ends with a demo, a written change note and a decision point.",
              "Acceptance is tested against the agreed criteria for that milestone, not against general satisfaction.",
            ],
          },
          {
            kind: "todo",
            text: `Milestone acceptance windows (how long you have to review before a milestone is deemed accepted), and consequences of delayed review: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Change requests",
        blocks: [
          {
            kind: "p",
            text: "New or changed requirements are logged as change requests, then specified, estimated and scheduled. They are accepted with an adjusted timeline and cost, or deferred.",
          },
          {
            kind: "todo",
            text: `Change-request pricing basis (fixed quote, time-and-materials rate, or included allowance per sprint): ${TODO}.`,
          },
        ],
      },
      {
        heading: "Commercial terms",
        blocks: [
          {
            kind: "todo",
            text: `Pricing model, currency, payment schedule, advance, invoice terms, late-payment interest and taxes are not confirmed: ${TODO}. No rates, deposit or refund conditions are published until they are agreed.`,
          },
        ],
      },
      {
        heading: "Intellectual property and handover",
        blocks: [
          {
            kind: "p",
            text: "Deliverables are handed over with source repositories, schema documentation, API reference, deployment steps and admin training, so your team is not dependent on us.",
          },
          {
            kind: "todo",
            text: `Exact IP assignment terms, timing of assignment relative to payment, moral rights, source escrow and reuse rights over generic framework code: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Third-party services and licences",
        blocks: [
          {
            kind: "p",
            text: "Where a project uses third-party services — hosting, SMS or WhatsApp gateways, payment processors or mapping — the accounts are held in your name where possible, and their costs are separate from our fees.",
          },
        ],
      },
      {
        heading: "Ongoing development retainers",
        blocks: [
          {
            kind: "list",
            items: [
              "A monthly allocation of engineering hours against a shared ticket board.",
              "Priorities are reviewed together monthly; unused capacity handling follows the agreed terms.",
              "Retainers cover feature development, defect fixing, maintenance and performance work in the same board.",
            ],
          },
          {
            kind: "todo",
            text: `Retainer hour blocks, rollover policy, response-time targets, out-of-hours support, notice period and annual revision: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Warranty and defects",
        blocks: [
          {
            kind: "p",
            text: "Defects against the agreed specification are fixed. A defect is behaviour that does not match the spec or acceptance criteria; a changed requirement is a change request.",
          },
          {
            kind: "todo",
            text: `Warranty period after launch, what it covers, exclusions (third-party changes, unauthorised modifications, hosting failures) and severity definitions: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Confidentiality",
        blocks: [
          {
            kind: "p",
            text: "Client information, data and product plans shared with us are confidential. Nothing is published, referenced or reused without written approval — which is why client names and screenshots appear only once approved.",
          },
          {
            kind: "todo",
            text: `Mutual NDA template, duration of confidentiality obligations and permitted disclosures: ${TODO}.`,
          },
        ],
      },
      {
        heading: "Termination and transition",
        blocks: [
          {
            kind: "todo",
            text: `Notice periods, termination for convenience or cause, payment for work completed, and handover assistance afterwards: ${TODO}. Our practice is to hand over cleanly, with documentation, however an engagement ends.`,
          },
        ],
      },
      {
        heading: "Governing law and disputes",
        blocks: [
          {
            kind: "todo",
            text: `Governing law, jurisdiction, escalation steps and any arbitration or mediation mechanism: ${TODO}. To be drafted with a qualified adviser for the jurisdiction the business operates in.`,
          },
        ],
      },
    ],
  },
];

export function generateStaticParams() {
  return docs.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const { doc } = await params;
  const found = docs.find((d) => d.slug === doc);
  if (!found) return {};
  return buildMetadata({
    title: found.meta.title,
    description: found.meta.description,
    path: `/legal/${found.slug}`,
  });
}

export default async function LegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const found = docs.find((d) => d.slug === doc);
  if (!found) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Legal", path: `/legal/${found.slug}` },
          { name: found.title, path: `/legal/${found.slug}` },
        ])}
      />

      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: found.title }]}
        eyebrow={found.eyebrow}
        title={found.title}
        lead={found.intro}
        aside={
          <nav className="mt-6 flex flex-wrap gap-2" aria-label="Legal documents">
            {docs.map((d) => (
              <Link
                key={d.slug}
                href={`/legal/${d.slug}`}
                className={`rounded-full border px-4 py-2 text-[13px] transition-all duration-300 ${
                  d.slug === found.slug
                    ? "border-copper bg-copper/12 text-copper"
                    : "border-line text-muted hover:border-line-strong hover:text-text"
                }`}
              >
                {d.navTitle}
              </Link>
            ))}
          </nav>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.28fr_0.72fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="label-mono text-faint">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line">
              {found.sections.map((s, i) => (
                <li key={s.heading}>
                  <a
                    href={`#${s.heading.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
                    className="block border-l border-transparent py-1 pl-4 text-[13px] leading-snug text-muted transition-colors hover:border-copper hover:text-text"
                  >
                    <span className="mr-2 font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
            <DraftNote className="mt-6">
              Draft policy. Items marked [TO CONFIRM] are commercial or legal details that have not been supplied and
              must be completed by the business, with qualified advice, before publication.
            </DraftNote>
          </aside>

          <div className="max-w-3xl">
            {found.sections.map((s, i) => (
              <section
                key={s.heading}
                id={s.heading.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}
                className="scroll-mt-28 border-t border-line py-8 first:border-t-0 first:pt-0"
              >
                <h2 className="text-[clamp(1.15rem,2.2vw,1.55rem)]">
                  <span className="mr-3 font-mono text-[11px] font-normal text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {s.blocks.map((b, bi) => {
                    if (b.kind === "p") {
                      return (
                        <p key={bi} className="text-[14.5px] leading-relaxed text-muted">
                          {b.text}
                        </p>
                      );
                    }
                    if (b.kind === "list") {
                      return (
                        <ul key={bi} className="space-y-2.5">
                          {b.items.map((it) => (
                            <li key={it} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                              <Icon name="check" size={14} className="mt-1 shrink-0 text-copper" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p
                        key={bi}
                        className="rounded-lg border border-dashed border-copper/40 bg-copper/5 px-4 py-3 text-[13.5px] leading-relaxed text-muted"
                      >
                        <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-copper">
                          To confirm
                        </span>
                        {b.text}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Section>

      <CtaStrip
        title="Questions about how we work together?"
        body="If any term here needs clarifying before you commit, ask. We would rather explain it now than argue about it later."
        primaryHref="/contact"
        primaryLabel="Ask a question"
        secondaryHref="/process"
        secondaryLabel="See the process"
      />
    </>
  );
}
