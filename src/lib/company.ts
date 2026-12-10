/**
 * SINGLE SOURCE OF TRUTH FOR BUSINESS IDENTITY.
 * -------------------------------------------------------------
 * Every name, contact detail and claim on this website is read from
 * this file. Fields marked `confirmed: false` are placeholders and
 * MUST be replaced with verified business information before launch.
 * The full checklist lives at /site-status.
 */

export type Confirmation = {
  value: string;
  confirmed: boolean;
  /** What is missing, shown on /site-status */
  note?: string;
};

const field = (value: string, confirmed = false, note?: string): Confirmation => ({
  value,
  confirmed,
  note,
});

export const company = {
  name: "Northstack",
  legalName: field(
    "Northstack [registered legal entity — TO CONFIRM]",
    false,
    "Registered company name, registration number and VAT/GST id are not available yet.",
  ),
  /** The one positioning statement used as the default meta description and the About lead. */
  positioning:
    "Northstack builds custom business software — CRM, ERP, web and mobile applications — and keeps developing it after launch.",
  claim: "We build business software — then we stay on it.",
  since: field("2019", false, "Year of founding / first client engagement needs confirmation."),
  email: field(
    "hello@northstack.example",
    false,
    "Business email address is a placeholder domain. Provide the real inbox (and a support inbox if separate).",
  ),
  phone: field("", false, "Business phone number not provided — hidden on the site until confirmed."),
  whatsapp: field("", false, "WhatsApp number not provided — hidden on the site until confirmed."),
  address: field(
    "",
    false,
    "Office address / city / country not provided. No location is published anywhere on the site until this is filled in.",
  ),
  workingModel: "Remote-first. Weekly demos and a shared ticket board.",
  audiences: ["Startups", "SMEs", "Established businesses", "Product companies", "International clients"],
  social: {
    linkedin: field("", false, "LinkedIn company page URL"),
    github: field("", false, "GitHub organisation URL"),
    x: field("", false, "X / Twitter handle"),
    clutch: field("", false, "Clutch or similar review profile URL"),
  },
  responsePromise: "A real engineer replies to every inquiry.",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

/** Contact details that are safe to render (only confirmed, non-empty values). */
export const visibleContacts = [
  company.email.confirmed && { label: "Email", value: company.email.value, href: `mailto:${company.email.value}` },
  company.phone.confirmed && company.phone.value && {
    label: "Phone",
    value: company.phone.value,
    href: `tel:${company.phone.value.replace(/\s/g, "")}`,
  },
  company.whatsapp.confirmed &&
    company.whatsapp.value && {
      label: "WhatsApp",
      value: company.whatsapp.value,
      href: `https://wa.me/${company.whatsapp.value.replace(/[^\d]/g, "")}`,
    },
].filter(Boolean) as { label: string; value: string; href: string }[];
