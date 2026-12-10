"use client";

import { useRef, useState } from "react";
import { processStages } from "@/data/site";
import { DrawIcon, Reveal } from "@/components/ui/motion";
import { FocusOnView } from "@/components/ui/motion-extras";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Eyebrow } from "@/components/ui/primitives";

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
  };

  return (
    <section id="process" className="relative scroll-mt-24 border-y border-line bg-surface-2/25 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="06">How we work</Eyebrow>
            <h2 className="mt-5 max-w-2xl text-[clamp(1.9rem,4.2vw,3.2rem)]">
              Eight stages, and you see
              <br />
              <span className="text-copper">working software at every one.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-muted">
              Discovery, a written spec, approved design, then two-week sprints on a staging URL you can click and reject.
            </p>
            <ButtonLink href="/process" variant="ghost" icon="arrowUpRight" className="mt-5">
              The full process
            </ButtonLink>
          </div>
        </div>

        <div className="relative mt-12">
          <div className="h-px w-full bg-line" aria-hidden="true">
            <div
              className="h-px origin-left bg-copper transition-transform duration-200"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <span className="mt-2 block font-mono text-[10px] text-faint">
            scroll horizontally · stage {Math.min(8, Math.round(progress * 7) + 1)} of 8
          </span>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="scrollbar-none -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8"
        >
          {processStages.map((s, i) => (
            <FocusOnView
              key={s.n}
              as="article"
              amount={0.65}
              className="process-stage group focus-surface w-[268px] shrink-0 snap-start rounded-xl border border-line bg-surface p-5 duration-400 hover:-translate-y-1.5 hover:border-copper/45 sm:w-[300px]"
            >
              <Reveal delay={i * 0.04}>
                <div className="flex items-start justify-between">
                  <span className="stage-number font-display text-3xl font-extrabold tracking-[-0.04em] text-line-strong transition-colors duration-400 group-hover:text-copper">
                    {s.n}
                  </span>
                  <span className="focus-icon text-copper">
                    <DrawIcon name={s.icon} size={22} />
                  </span>
                </div>
                <p className="mt-4 font-display text-[17px] font-bold tracking-[-0.02em]">{s.title}</p>
                <p className="mt-1 label-mono text-faint">{s.duration}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{s.body}</p>
                <ul className="mt-4 space-y-1.5 border-t border-line pt-3.5">
                  {s.outputs.map((o) => (
                    <li key={o} className="flex items-center gap-2 font-mono text-[10px] text-muted">
                      <Icon name="check" size={11} className="text-copper" />
                      {o}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </FocusOnView>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-copper/35 bg-copper/5 px-5 py-4">
            <Icon name="support" size={20} className="text-copper" />
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted">
              Stage 08 loops back to stage 02: new requirements go through the same steps.
            </p>
            <ButtonLink href="/ongoing-development" variant="quiet" className="ml-auto">
              Ongoing development
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
