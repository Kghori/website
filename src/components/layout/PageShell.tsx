import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs, Eyebrow } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

export function PageHeader({
  breadcrumbs,
  eyebrow,
  index,
  title,
  lead,
  aside,
}: {
  breadcrumbs: { name: string; href?: string }[];
  eyebrow: string;
  index?: string;
  title: ReactNode;
  lead: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="page-masthead relative overflow-hidden">
      <div className="page-masthead-inner relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <Breadcrumbs items={breadcrumbs} />
        <div className="page-masthead-layout grid lg:items-end">
          <div>
            <Eyebrow index={index}>{eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.1rem,5.4vw,3.9rem)] font-extrabold">{title}</h1>
          </div>
          <div className="lg:pb-3">
            <p className="page-lead max-w-lg text-muted">{lead}</p>
            {aside}
          </div>
        </div>
      </div>
    </header>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`page-section scroll-mt-24 ${className}`}>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">{children}</div>
    </section>
  );
}

/** Contextual closing CTA — the service or project it sits on sets the wording. */
export function CtaStrip({
  title,
  body,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="cta-strip relative overflow-hidden">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.6rem,3.4vw,2.5rem)]">{title}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-2.5 rounded-full bg-copper px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-soft"
            >
              {primaryLabel}
              <Icon name="arrow" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-6 py-3.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-copper"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
