"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faqs } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Eyebrow } from "@/components/ui/primitives";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow index="08">Questions we actually get</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,4.2vw,3.2rem)]">
              Before you
              <br />
              <span className="text-copper">send an inquiry.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[1.0625rem] leading-relaxed text-muted">
              Straight answers on takeovers, ownership and pricing. Ask anything else on the first call.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact">Ask us directly</ButtonLink>
            </div>
          </div>

          <ul className="flex flex-col">
            {faqs.map((f, i) => {
              const on = open === i;
              return (
                <li key={f.q} className="border-t border-line last:border-b">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(on ? null : i)}
                      aria-expanded={on}
                      className="group flex w-full items-start gap-5 py-5 text-left"
                    >
                      <span
                        className={`mt-1 font-mono text-[10px] transition-colors duration-300 ${
                          on ? "text-copper" : "text-faint"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 font-display text-[clamp(1rem,1.8vw,1.2rem)] font-bold leading-snug tracking-[-0.02em] transition-colors duration-300 ${
                          on ? "text-copper" : "group-hover:text-copper"
                        }`}
                      >
                        {f.q}
                      </span>
                      <span
                        className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-400 ${
                          on ? "rotate-45 border-copper text-copper" : "border-line text-muted group-hover:border-copper"
                        }`}
                      >
                        <Icon name="close" size={12} className={on ? "" : "rotate-45"} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pl-10 pr-10 text-[14.5px] leading-relaxed text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
