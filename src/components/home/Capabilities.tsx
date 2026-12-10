"use client";

import Link from "next/link";
import { services } from "@/data/services";
import { DrawIcon, Reveal, useActiveIndex } from "@/components/ui/motion";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, Pill, Tag } from "@/components/ui/primitives";

const ids = services.map((s) => `cap-${s.slug}`);

export function Capabilities() {
  const active = useActiveIndex(ids, 0.42);
  const current = services[active];

  return (
    <section id="capabilities" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="capabilities-layout grid gap-14">
          {/* Sticky index */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow index="01">What we build</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,4vw,3rem)]">
              Eight things we do properly,
              <br />
              <span className="text-copper">not eighty we claim.</span>
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-muted">
              Each service is backed by a live system we can show.
            </p>

            <div className="capability-current mt-8 hidden lg:block">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-copper">
                  <DrawIcon name={current.icon} size={26} />
                </span>
                <div className="min-w-0">
                  <p className="label-mono text-faint">
                    {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 truncate font-display text-lg font-bold tracking-[-0.02em]">{current.name}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{current.summary}</p>
              <Link
                href={`/services/${current.slug}`}
                className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
              >
                Open {current.name}
                <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <ol className="capability-index mt-8 hidden flex-col gap-0.5 lg:flex" aria-hidden="true">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <a
                    href={`#cap-${s.slug}`}
                    className={`flex items-center gap-3 border-l py-1.5 pl-4 text-[13px] transition-all duration-400 ${
                      i === active
                        ? "border-copper text-text"
                        : "border-line text-faint hover:border-line-strong hover:text-muted"
                    }`}
                  >
                    <span className="font-mono text-[10px]">{String(i + 1).padStart(2, "0")}</span>
                    {s.name}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          {/* Scrolling panels */}
          <div className="flex flex-col">
            {services.map((s, i) => (
              <article
                key={s.slug}
                id={`cap-${s.slug}`}
                data-current={i === active}
                className={`capability-entry focus-surface scroll-mt-28 rounded-2xl border p-6 duration-500 sm:p-8 ${
                  i === active ? "border-copper/40 bg-surface" : "border-line bg-surface/40"
                }`}
              >
                <Reveal>
                  <div className="flex items-start gap-4">
                    <span
                      className={`capability-icon grid h-12 w-12 shrink-0 place-items-center rounded-lg border transition-colors duration-500 ${
                        i === active ? "border-copper/50 bg-copper/10 text-copper" : "border-line bg-surface-2 text-muted"
                      }`}
                    >
                      <DrawIcon name={s.icon} size={22} active={i === active} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="text-[clamp(1.2rem,2.2vw,1.6rem)]">{s.name}</h3>
                        <Pill tone={s.status === "active" ? "copper" : "muted"} dot={s.status === "active"}>
                          {s.statusLabel}
                        </Pill>
                      </div>
                      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{s.summary}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                    <Link
                      href={`/services/${s.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
                    >
                      {s.name} in detail
                      <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(s.name)}`}
                      className="ml-auto inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
                    >
                      <Icon name="mail" size={14} />
                      {s.cta.label}
                    </Link>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
