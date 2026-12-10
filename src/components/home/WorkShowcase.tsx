"use client";

import Link from "next/link";
import { useState } from "react";
import { statusMeta, work } from "@/data/work";
import { previews } from "@/components/ui/Dashboards";
import { Reveal } from "@/components/ui/motion";
import { ZoomFrame } from "@/components/ui/motion-extras";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Eyebrow, Pill } from "@/components/ui/primitives";

const featured = work.filter((w) => w.featured);

export function WorkShowcase() {
  const [active, setActive] = useState(0);
  const current = featured[active];
  const Preview = previews[current.preview];

  return (
    <section id="work" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="05">Selected work</Eyebrow>
            <h2 className="mt-5 max-w-2xl text-[clamp(1.9rem,4.2vw,3.2rem)]">
              Live projects, <span className="text-copper">and what each one does.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted">
            Select a project to see its interface. All five are live and still being developed.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <ul className="selected-work-list flex flex-col">
            {featured.map((item, i) => {
              const on = i === active;
              const meta = statusMeta[item.status];
              return (
                <li key={item.slug}>
                  <Link
                    href={`/work/${item.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-current={on ? "true" : undefined}
                    className="group block w-full border-t border-line py-5 text-left transition-colors duration-400 last:border-b hover:border-copper/40"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 font-mono text-[10px] transition-colors duration-400 ${
                          on ? "text-copper" : "text-faint"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="label-mono text-faint">{item.category}</span>
                          <Pill tone={meta.tone} dot>
                            {meta.label}
                          </Pill>
                        </div>
                        <p
                          className={`mt-2 font-display text-[clamp(1.05rem,2vw,1.4rem)] font-bold leading-snug tracking-[-0.02em] transition-colors duration-400 ${
                            on ? "text-copper" : "text-text"
                          }`}
                        >
                          {item.title}
                        </p>
                        <p
                          className="grid text-[13.5px] leading-relaxed text-muted transition-all duration-500"
                          style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0.65 }}
                        >
                          <span className="overflow-hidden">{item.summary}</span>
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 text-[13px] font-medium text-copper opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100">
                          Open case study
                          <Icon name="arrowUpRight" size={13} />
                        </span>
                      </div>
                    </div>
                    <span
                      className="mt-5 block h-px origin-left bg-copper transition-transform duration-700"
                      style={{ transform: on ? "scaleX(1)" : "scaleX(0)" }}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="selected-project-frame rounded-2xl border border-line">
                <ZoomFrame key={current.slug} from={1.05} lift={10}>
                  <Preview />
                </ZoomFrame>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1 pb-1">
                  <div className="min-w-0">
                    <p className="label-mono text-faint">
                      {current.industry} · {current.status === "internal" ? "internal R&D" : "client engagement"}
                    </p>
                    <p className="mt-1.5 truncate font-display text-[15px] font-bold tracking-[-0.02em]">
                      {current.title}
                    </p>
                  </div>
                  <Link
                    href={`/work/${current.slug}`}
                    className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[13px] font-medium transition-all duration-300 hover:border-copper hover:text-copper"
                  >
                    Case study
                    <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ButtonLink href="/work" variant="ghost" icon="arrowUpRight">
                All projects & filters
              </ButtonLink>
              <span className="font-mono text-[11px] text-faint">
                {work.length} documented engagements · CRM, ERP, web, mobile, ongoing
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
