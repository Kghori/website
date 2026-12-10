import type { Metadata } from "next";
import { company, siteUrl } from "./company";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noindex?: boolean;
};

export function buildMetadata({ title, description, path, keywords, noindex }: MetaInput): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  const fullTitle = title;
  return {
    title: fullTitle,
    description,
    keywords: keywords && keywords.length > 0 ? keywords : undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: company.name,
      title: fullTitle,
      description,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

/* ----------------------------- Structured data ---------------------------- */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: siteUrl,
    description: company.positioning,
    // address, telephone and foundingDate are intentionally omitted until
    // the corresponding values in src/lib/company.ts are confirmed.
    knowsAbout: [
      "Custom software development",
      "CRM software development",
      "ERP software development",
      "Web application development",
      "Mobile application development",
      "SaaS product engineering",
      "Application maintenance and support",
    ],
    areaServed: "Worldwide (remote-first delivery)",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: siteUrl,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: company.name },
  };
}

export function serviceSchema(service: { name: string; summary: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@type": "Organization", name: company.name, url: siteUrl },
    areaServed: "Worldwide (remote-first delivery)",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** SoftwareApplication markup is only emitted where a real status is known. */
export function softwareApplicationSchema(item: {
  title: string;
  summary: string;
  slug: string;
  category: string;
  status: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: item.title,
    applicationCategory: item.category,
    description: item.summary,
    url: `${siteUrl}/work/${item.slug}`,
    softwareVersion: item.status,
    creator: { "@type": "Organization", name: company.name, url: siteUrl },
  };
}
