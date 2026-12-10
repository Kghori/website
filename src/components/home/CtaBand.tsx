"use client";

import Link from "next/link";
import { differentiators } from "@/data/site";
import { company } from "@/lib/company";
import { DrawIcon, MaskLines, Reveal } from "@/components/ui/motion";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/primitives";

export function Differentiators() {
  return (
    <section className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Eyebrow>Why teams stay</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.6rem,3.2vw,2.4rem)]">Four reasons engagements last years, not months.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.08}>
                <div className="group h-full border-t border-line pt-5">
                  <span className="inline-flex text-copper transition-transform duration-500 group-hover:-translate-y-1">
                    <DrawIcon name={d.icon} size={24} />
                  </span>
                  <p className="mt-4 font-display text-[16px] font-bold tracking-[-0.02em]">{d.title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section id="start" className="relative scroll-mt-24 overflow-hidden bg-bg-deep py-24 lg:py-32">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Eyebrow index="09">Start</Eyebrow>
            <MaskLines
              as="h2"
              className="mt-6 font-display text-[clamp(2.2rem,5.6vw,4rem)] font-extrabold leading-[1] tracking-[-0.04em]"
              lines={[<>Tell us what</>, <>needs building.</>]}
            />
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted">
                A new CRM, an ERP module or an app that needs looking after. An engineer replies with a first read on scope.
              </p>
            </Reveal>
            <Reveal delay={0.35} className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-copper px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-soft"
              >
                Request a project
                <Icon name="arrow" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2.5 rounded-full border border-line-strong px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-copper"
              >
                Review the work first
              </Link>
            </Reveal>
            {!company.email.confirmed && (
              <p className="mt-6 max-w-lg rounded-lg border border-dashed border-line-strong px-4 py-3 font-mono text-[11px] leading-relaxed text-faint">
                Email, phone and location are not confirmed yet, so only the form is published. Set them in src/lib/company.ts.
              </p>
            )}
          </div>

          <Reveal delay={0.2}>
            <ol className="panel rounded-2xl p-7 sm:p-8">
              {[
                {
                  t: "You describe the requirement",
                  d: "Service, budget, timeline and details.",
                },
                {
                  t: "A first read within one business day",
                  d: "Feasibility, risks and open questions.",
                },
                {
                  t: "A scoping call with an engineer",
                  d: "We walk through your process, systems and first milestone.",
                },
                {
                  t: "A written proposal",
                  d: "Scope, milestones, reviews and the ongoing option.",
                },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4 border-b border-line py-5 last:border-0 last:pb-0 first:pt-0">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-copper/40 font-mono text-[10px] text-copper">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[14.5px] font-semibold">{s.t}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
