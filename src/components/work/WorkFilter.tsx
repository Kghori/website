"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { statusMeta, work, workCategories } from "@/data/work";
import { Icon } from "@/components/ui/Icon";
import { Pill, Tag } from "@/components/ui/primitives";
import { PreviewByKey } from "@/components/ui/Dashboards";

const industries = ["All industries", ...Array.from(new Set(work.map((w) => w.industry)))];

export function WorkFilter() {
  const [category, setCategory] = useState<string>("All");
  const [industry, setIndustry] = useState("All industries");
  const reduce = useReducedMotion();

  const items = useMemo(
    () =>
      work.filter(
        (w) => (category === "All" || w.category === category) && (industry === "All industries" || w.industry === industry),
      ),
    [category, industry],
  );

  const chips = ["All", ...workCategories];

  return (
    <div>
      <div className="portfolio-filters border-y border-line py-5">
        <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Filter by category">
          {chips.map((c) => {
            const on = c === category;
            const count = c === "All" ? work.length : work.filter((w) => w.category === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={on}
                className={`shrink-0 rounded-full border px-4 py-2 text-[13px] transition-all duration-300 ${
                  on
                    ? "border-copper bg-copper/12 text-copper"
                    : "border-line text-muted hover:border-line-strong hover:text-text"
                }`}
              >
                {c}
                <span className="ml-2 font-mono text-[10px] text-faint">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Filter by industry">
          {industries.map((ind) => {
            const on = ind === industry;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => setIndustry(ind)}
                aria-pressed={on}
                className={`shrink-0 rounded-full px-3.5 py-1.5 label-mono transition-colors duration-300 ${
                  on ? "bg-text text-bg" : "text-faint hover:text-text"
                }`}
              >
                {ind}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] text-faint" aria-live="polite">
        Showing {items.length} of {work.length} engagements
      </p>

      <motion.ul layout={!reduce} className="portfolio-grid mt-8 grid">
        <AnimatePresence mode="popLayout">
          {items.map((w) => {
            const meta = statusMeta[w.status];
            return (
              <motion.li
                layout={!reduce}
                key={w.slug}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/work/${w.slug}`}
                  className="portfolio-project group"
                >
                  <div className="portfolio-visual">
                    <PreviewByKey name={w.preview} />
                  </div>
                  <div className="portfolio-copy">
                  <div className="flex items-start justify-between gap-4">
                    <span className="label-mono text-faint">{w.category}</span>
                    <Pill tone={meta.tone} dot>
                      {meta.label}
                    </Pill>
                  </div>

                  <h2 className="mt-5 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] transition-colors duration-300 group-hover:text-copper">
                    {w.title}
                  </h2>
                  <p className="mt-1 font-mono text-[10px] text-faint">{w.industry}</p>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted">{w.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(w.modules ?? w.features).slice(0, 3).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 border-t border-line pt-4 text-[13.5px] font-medium text-copper">
                    Open case study
                    <Icon name="arrowUpRight" size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      {items.length === 0 && (
        <p className="mt-10 rounded-xl border border-dashed border-line-strong px-6 py-10 text-center text-sm text-muted">
          No engagements match that combination. Clear a filter, or ask us directly.
        </p>
      )}
    </div>
  );
}
