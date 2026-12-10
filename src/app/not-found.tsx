import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/data/services";
import { company } from "@/lib/company";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-[68px]">
      <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-[1280px] flex-col justify-center px-5 py-20 sm:px-8">
        <p className="label-mono text-copper">404 · route not found</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,6vw,4.2rem)] font-extrabold">
          This page does not exist —
          <br />
          <span className="text-copper">but the work does.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
          The URL you followed is not part of this site. Everything {company.name} builds and documents is reachable
          from the links below.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          {[
            { href: "/", label: "Home" },
            { href: "/work", label: "Work index" },
            { href: "/services", label: "Services" },
            { href: "/contact", label: "Request a project" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-copper"
            >
              {l.label}
              <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="label-mono text-faint">Popular service pages</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-muted transition-colors hover:border-copper hover:text-copper"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
