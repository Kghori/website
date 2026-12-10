"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { engagementModels, ongoingCapabilities } from "@/data/site";
import { DrawIcon, Reveal } from "@/components/ui/motion";
import { FocusOnView } from "@/components/ui/motion-extras";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Eyebrow, Pill } from "@/components/ui/primitives";

export function OngoingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 72%", "end 78%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <section id="ongoing" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow index="04">Ongoing development</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,4.2vw,3.2rem)]">
              Launch is the start
              <br />
              <span className="text-copper">of the work.</span>
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-muted">
              Most of our work continues after launch: modules, tickets and fixes from the team that knows the codebase.
            </p>

            <div className="mt-9 space-y-3">
              {engagementModels.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08}>
                  <div className="engagement-item group rounded-xl border border-line bg-surface/60 p-4 transition-all duration-400 hover:border-copper/40 hover:bg-surface">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-display text-[15px] font-bold tracking-[-0.02em]">{m.name}</p>
                      <span className="label-mono text-faint">0{i + 1}</span>
                    </div>
                    <p className="mt-1 text-[13px] text-copper">{m.for}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{m.body}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.best.map((b) => (
                        <span key={b} className="rounded border border-line px-1.5 py-0.5 font-mono text-[9.5px] text-faint">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact?service=Ongoing%20development%20and%20maintenance">
                Hand over an existing product
              </ButtonLink>
              <ButtonLink href="/ongoing-development" variant="ghost" icon="arrowUpRight">
                How ongoing work runs
              </ButtonLink>
            </div>
          </div>

          {/* Scroll-drawn timeline */}
          <div ref={ref} className="relative pl-10 sm:pl-14">
            <div className="absolute left-[11px] top-2 h-[calc(100%-2rem)] w-px bg-line sm:left-[19px]" aria-hidden="true" />
            <motion.div
              className="absolute left-[11px] top-2 h-[calc(100%-2rem)] w-px origin-top bg-copper sm:left-[19px]"
              style={{ scaleY: reduce ? 1 : progress }}
              aria-hidden="true"
            />
            <div className="absolute left-0 top-2 flex h-[calc(100%-2rem)] flex-col justify-between" aria-hidden="true">
              {ongoingCapabilities.map((_, i) => (
                <span key={i} className="relative h-px w-[23px] sm:w-[39px]">
                  <span className="absolute inset-y-0 left-0 w-full bg-line" />
                </span>
              ))}
            </div>

            <ol className="flex flex-col gap-3">
              {ongoingCapabilities.map((c, i) => (
                <li key={c.title}>
                  <Reveal delay={i * 0.04}>
                    <FocusOnView
                      as="div"
                      amount={0.6}
                      className="timeline-item group focus-surface relative flex gap-4 rounded-xl border border-line bg-surface/50 p-5 duration-400 hover:-translate-y-0.5 hover:border-copper/40 hover:bg-surface"
                    >
                      <span
                        className="node-dot absolute -left-10 top-6 grid h-[23px] w-[23px] place-items-center rounded-full border border-line bg-bg transition-colors duration-500 group-hover:border-copper sm:-left-14 sm:h-[39px] sm:w-[39px]"
                        aria-hidden="true"
                      >
                        <span className="focus-icon text-copper">
                          <DrawIcon name={c.icon} size={16} />
                        </span>
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                          <p className="font-display text-[16px] font-bold tracking-[-0.02em]">{c.title}</p>
                        </div>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{c.body}</p>
                      </div>
                    </FocusOnView>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <div className="mt-6 rounded-xl border border-copper/30 bg-copper/6 p-5">
                <Pill tone="copper" dot>
                  Codebase takeover
                </Pill>
                <p className="mt-3.5 text-[14px] leading-relaxed text-muted">
                  Inherited an app nobody understands? We audit, stabilise and document it, then propose changes with a costed plan.
                </p>
                <a
                  href="/work/legacy-takeover-retainer"
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
                >
                  See how a takeover runs
                  <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
