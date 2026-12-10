"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Right-hand section rail: shows where the visitor is, and pulls attention to
 * the active section label. Hidden on touch/small screens.
 */
export function ScrollRail({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.42;
      let current = sections[0]?.id ?? "";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <div className="section-rail pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 2xl:block">
      <ul className="pointer-events-auto flex flex-col items-end gap-3.5">
        {sections.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex items-center justify-end gap-3"
                aria-label={`Go to ${s.label}`}
                aria-current={on ? "true" : undefined}
              >
                <span
                  className={`label-mono transition-all duration-500 ${
                    on ? "text-copper opacity-100" : "text-faint opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {s.label}
                </span>
                <motion.span
                  className={`block h-px bg-current transition-colors duration-500 ${on ? "text-copper" : "text-faint"}`}
                  animate={{ width: on ? 34 : 14, opacity: on ? 1 : 0.5 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
