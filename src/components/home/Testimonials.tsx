"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonialSlots } from "@/data/site";
import { getWork } from "@/data/work";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, DraftNote } from "@/components/ui/primitives";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (paused || reduce) return;
    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % testimonialSlots.length), 7000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, reduce]);

  const slot = testimonialSlots[index];
  const project = getWork(slot.project);

  const go = (dir: number) => {
    setIndex((i) => (i + dir + testimonialSlots.length) % testimonialSlots.length);
    setPaused(true);
    window.setTimeout(() => setPaused(false), 12000);
  };

  return (
    <section id="voices" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow index="07">Client reviews</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,4.2vw,3.2rem)]">
              We publish reviews
              <br />
              <span className="text-copper">we can verify.</span>
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-muted">
              Reviews appear here only with written client approval — name, company and photo.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              These are reserved slots for real engagements. Ask during discovery for a reference call.
            </p>
            <div className="mt-7">
              <DraftNote>
                No verified testimonials yet. Add them in{" "}
                <span className="text-muted">src/data/site.ts</span> and the slider renders them automatically.
              </DraftNote>
            </div>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
            >
              Ask for a reference conversation
              <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative"
          >
            <div className="review-surface panel relative overflow-hidden rounded-2xl p-7 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 sm:p-9">
              <span className="absolute right-6 top-6 text-line-strong">
                <Icon name="quote" size={44} />
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={slot.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-4">
                    <motion.span
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-dashed border-line-strong bg-surface-2 font-display text-lg font-bold text-faint"
                      initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.78 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.05, ease: [0.16, 1, 0.3, 1] }}
                    >
                      ?
                    </motion.span>
                    <div className="min-w-0">
                      <p className="font-display text-[16px] font-bold tracking-[-0.02em] text-muted">
                        [Client name — to confirm]
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-faint">[Company] · {slot.context}</p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-2.5" aria-hidden="true">
                    {[100, 94, 86, 62].map((w, i) => (
                      <motion.span
                        key={i}
                        className="block h-2.5 rounded-full bg-surface-2"
                        style={{ width: `${w}%`, transformOrigin: "left" }}
                        initial={reduce ? { opacity: 1 } : { opacity: 0, scaleX: 0.55 }}
                        animate={{ opacity: 0.55 + i * 0.1, scaleX: 1 }}
                        transition={{
                          duration: reduce ? 0 : 0.55,
                          delay: reduce ? 0 : 0.14 + i * 0.085,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-4 font-mono text-[11px] text-faint">
                    Awaiting a verified review for this engagement.
                  </p>

                  {project && (
                    <div className="mt-7 border-t border-line pt-5">
                      <p className="label-mono text-faint">Related work</p>
                      <Link
                        href={`/work/${project.slug}`}
                        className="group mt-2 flex items-start gap-3 rounded-lg border border-line bg-surface-2/40 p-3.5 transition-colors duration-300 hover:border-copper/45"
                      >
                        <span className="mt-0.5 text-copper">
                          <Icon name="arrowUpRight" size={16} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14px] font-semibold">{project.title}</span>
                          <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">
                            {project.summary}
                          </span>
                        </span>
                      </Link>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-copper hover:text-copper"
                  aria-label="Previous review slot"
                >
                  <Icon name="chevron" size={16} className="rotate-90" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-copper hover:text-copper"
                  aria-label="Next review slot"
                >
                  <Icon name="chevron" size={16} className="-rotate-90" />
                </button>
              </div>
              <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Review slots">
                {testimonialSlots.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Review slot ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className="h-1 flex-1 rounded-full bg-line transition-colors duration-500"
                    style={{ background: i === index ? "var(--c-copper)" : undefined }}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-faint">
                {index + 1}/{testimonialSlots.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
