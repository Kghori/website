import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type UIIcon } from "./Icon";

/* --------------------------------- Buttons -------------------------------- */

const base =
  "button-base group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-md font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-copper text-[#fff] px-5 py-3 text-sm hover:bg-copper-soft hover:-translate-y-0.5",
  ghost:
    "border border-line-strong px-6 py-3 text-sm text-text hover:border-copper hover:text-copper hover:-translate-y-0.5",
  quiet: "px-4 py-2 text-sm text-muted hover:text-copper",
  solid: "button-solid px-5 py-3 text-sm hover:-translate-y-0.5",
} as const;

type BtnProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  icon?: UIIcon;
  full?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  icon = "arrow",
  full,
}: BtnProps & { href: string }) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <Icon
        name={icon}
        size={16}
        className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
      />
    </>
  );
  const cls = `${base} ${variants[variant]} sweep ${full ? "w-full" : ""} ${className}`;
  return isExternal ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-sm font-medium text-copper underline-grow ${className}`}
    >
      {children}
      <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/* ---------------------------------- Chips --------------------------------- */

const tones = {
  copper: "border-copper/45 text-copper bg-copper/8",
  teal: "border-teal/45 text-teal bg-teal/8",
  blue: "border-line-strong text-muted bg-surface-2",
  muted: "border-line text-faint bg-transparent",
} as const;

export function Pill({
  children,
  tone = "muted",
  className = "",
  dot,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={`status-pill inline-flex items-center gap-2 rounded-full border px-3 py-1 label-mono ${tones[tone]} ${className}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current pulse-node" />}
      {children}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="content-tag inline-flex items-center rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}

/* ------------------------------ Section labels ---------------------------- */

export function Eyebrow({
  index,
  children,
  className = "",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`editorial-eyebrow flex items-center gap-3 label-mono text-copper ${className}`}>
      {index && <span className="text-faint">{index}</span>}
      <span className="eyebrow-rule h-px w-8 bg-copper/60" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  index,
  title,
  lead,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow && (
        <Eyebrow index={index} className={align === "center" ? "justify-center" : ""}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="mt-5 text-[clamp(1.85rem,4.2vw,3.15rem)]">{title}</h2>
      {lead && <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

/* ---------------------------------- Rule ---------------------------------- */

export function Rule({ className = "" }: { className?: string }) {
  return <div className={`hairline w-full ${className}`} aria-hidden="true" />;
}

/* ------------------------------- Breadcrumbs ------------------------------ */

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 label-mono text-faint">
      {items.map((item, i) => (
        <span key={item.name} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-copper">
              {item.name}
            </Link>
          ) : (
            <span className="text-muted" aria-current="page">
              {item.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* --------------------------------- JsonLd --------------------------------- */

export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}

/* --------------------------------- Marquee -------------------------------- */

export function Marquee({
  items,
  reverse,
  slow,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  slow?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className}`} aria-hidden="true">
      <div
        className={`marquee-track flex shrink-0 items-center gap-10 pr-10 ${slow ? "marquee-track-slow" : ""} ${
          reverse ? "marquee-reverse" : ""
        }`}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 label-mono text-faint">
            {item}
            <span className="h-1 w-1 rotate-45 bg-copper/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- Placeholder marker --------------------------- */

export function DraftNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`draft-note inline-flex items-start gap-2 rounded-md border border-dashed border-line-strong bg-surface-2/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-faint ${className}`}
    >
      <Icon name="alert" size={13} className="mt-px shrink-0" />
      <span>{children}</span>
    </p>
  );
}
