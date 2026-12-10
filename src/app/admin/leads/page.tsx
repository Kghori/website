import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/layout/PageShell";
import { LeadsInbox } from "@/components/admin/LeadsInbox";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Lead Inbox",
  description: "Token-gated inbox of project inquiries stored by this website.",
  path: "/admin/leads",
  noindex: true,
});

export default function AdminLeadsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Lead inbox" }]}
        eyebrow="Internal · not indexed"
        index="DB"
        title={
          <>
            Inquiries, straight from
            <br />
            <span className="text-copper">the database.</span>
          </>
        }
        lead="Every form submission is persisted server-side with its source page, service and context. Nothing is sent to a third-party CRM until an integration is configured."
      />
      <Section>
        <LeadsInbox />
      </Section>
    </>
  );
}
