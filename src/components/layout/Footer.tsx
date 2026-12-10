import Link from "next/link";
import { company, visibleContacts } from "@/lib/company";
import { services } from "@/data/services";
import { technologies } from "@/data/site";
import { Marquee, Rule } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "How we work", href: "/process" },
  { label: "Ongoing development", href: "/ongoing-development" },
];

const legalLinks = [
  { label: "Terms & Conditions", href: "/legal/terms" },
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Project Engagement Policy", href: "/legal/engagement" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer relative">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="footer-ticker">
          <Marquee items={technologies} slow />
        </div>
        <Rule />

        <div className="footer-columns grid">
          <div className="footer-intro">
            <p className="font-display text-2xl font-extrabold tracking-[-0.03em]">{company.claim}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{company.positioning}</p>
            <p className="mt-5 max-w-sm font-mono text-[11px] leading-relaxed text-faint">{company.workingModel}</p>
            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-copper"
            >
              Request a project
              <Icon name="arrow" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <nav aria-label="Services">
            <p className="label-mono text-faint">Services</p>
            <ul className="mt-5 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted underline-grow transition-colors hover:text-text"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="label-mono text-faint">Company</p>
            <ul className="mt-5 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted underline-grow transition-colors hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-direct">
            <p className="label-mono text-faint">Direct</p>
            <ul className="mt-5 space-y-3">
              {visibleContacts.length === 0 && (
                <li className="rounded-md border border-dashed border-line-strong px-3 py-2.5 font-mono text-[11px] leading-relaxed text-faint">
                  Contact details not confirmed yet. Set them in <span className="text-muted">src/lib/company.ts</span>.
                  The inquiry form works.
                </li>
              )}
              {visibleContacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="group flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-copper"
                  >
                    <Icon name={c.label === "Email" ? "mail" : "phone"} size={15} />
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">{company.responsePromise}</p>
          </div>
        </div>

        <Rule />

        <div className="footer-bottom flex flex-col gap-5 text-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName.confirmed ? company.legalName.value : company.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="underline-grow transition-colors hover:text-text">
                {l.label}
              </Link>
            ))}
            <Link href="/site-status" className="underline-grow transition-colors hover:text-text">
              Content status
            </Link>
          </nav>
        </div>
      </div>

      <div className="footer-signature relative px-5 sm:px-8" aria-hidden="true">
        <p className="select-none font-display">
          {company.name.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
