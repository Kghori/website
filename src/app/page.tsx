import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Capabilities } from "@/components/home/Capabilities";
import { CrmErp } from "@/components/home/CrmErp";
import { OngoingSection } from "@/components/home/OngoingSection";
import { WorkShowcase } from "@/components/home/WorkShowcase";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { CtaBand, Differentiators } from "@/components/home/CtaBand";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { JsonLd } from "@/components/ui/primitives";
import { homeSections } from "@/data/site";
import { services } from "@/data/services";
import { buildMetadata, faqSchema, serviceSchema } from "@/lib/seo";
import { faqs } from "@/data/site";
import { company } from "@/lib/company";

export const metadata: Metadata = buildMetadata({
  title: `${company.name} — Software Development Company for CRM & ERP Products`,
  description:
    "Custom software development company building CRM, ERP, web and mobile business systems — then keeping them in continuous development with tickets, new modules and maintenance.",
  path: "/",
  keywords: [
    "software development company",
    "custom software development",
    "CRM software development",
    "ERP software development",
    "web application development",
    "ongoing software development",
    "software maintenance services",
    "SaaS product development",
  ],
});

export default function HomePage() {
  const featuredServices = services.filter((s) =>
    ["crm-software-development", "erp-software-development", "ongoing-development-support"].includes(
      s.slug,
    ),
  );

  return (
    <>
      <JsonLd data={[faqSchema(faqs), ...featuredServices.map((s) => serviceSchema(s))]} />
      <ScrollRail sections={homeSections} />
      <Hero />
      <Capabilities />
      <CrmErp />
      <OngoingSection />
      <WorkShowcase />
      <Process />
      <Differentiators />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
