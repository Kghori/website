"use client";

/**
 * Second-layer motion primitives — purely additive to `motion.tsx`.
 * ---------------------------------------------------------------
 * These extend the existing animation system with the scroll-linked
 * behaviour the site was missing:
 *
 *   Emphasis   – progressive word-by-word reading focus (scroll-linked)
 *   Parallax   – depth on decorative layers (auto-disabled on compact)
 *   ZoomFrame  – scroll-linked image/interface zoom + clipping
 *   FocusOnView– viewport-centre focus state for cards, stages, nodes
 *
 * All of them are transform/opacity only, run zero scroll event listeners
 * of their own (they read framer-motion's scroll values), and resolve to a
 * static, fully readable state under prefers-reduced-motion or on mobile.
 */

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ utils -- */

/** Compact viewports get the calm variant of every scroll-linked effect. */
export function useIsCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return compact;
}

/* ---------------------------------------------------------------- Emphasis -- */

function Word({
  progress,
  start,
  end,
  children,
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  // The highlight sweeps in behind the word. The word itself is never dimmed,
  // so contrast and readability are identical whether or not it is active.
  const mark = useTransform(progress, [start, end], reduce ? [0, 0] : [0, 1]);
  const width = useTransform(progress, [start, end], reduce ? [1, 1] : [0.18, 1]);

  return (
    <span className="relative inline-block">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-[-0.14em] inset-y-[0.02em] rounded-[3px] bg-copper/22"
        style={{ opacity: mark, scaleX: width, transformOrigin: "left center" }}
      />
      <span className="relative">{children}&nbsp;</span>
    </span>
  );
}

/**
 * Scroll-linked reading emphasis. As the block moves through the reading line,
 * a copper marker sweeps in behind each word in sequence — content highlighting
 * that adds focus without ever reducing contrast or hiding text.
 */
export function Emphasis({
  text,
  className = "",
  as = "p",
}: {
  text: string;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.38"],
  });

  const words = text.trim().split(/\s+/);
  const step = 0.8 / Math.max(words.length, 1);
  const Tag = as as unknown as "p";

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i * step;
        const end = Math.min(1, start + step * 2.2);
        return (
          <Word key={`${w}-${i}`} progress={scrollYProgress} start={start} end={end}>
            {w}
          </Word>
        );
      })}
    </Tag>
  );
}

/* ----------------------------------------------------------------- Parallax -- */

/** Depth offset on decorative layers. `distance` is in px, disabled when compact. */
export function Parallax({
  children,
  distance = 60,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const compact = useIsCompact();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start", "end"] });
  const amount = reduce || compact ? 0 : distance;
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);

  return (
    <motion.div ref={ref} className={className} style={{ y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------- ZoomFrame -- */

/**
 * Scroll-linked zoom for imagery and product interfaces. Clips its content so
 * the zoom never causes horizontal overflow; settles to exactly 1.0 at the
 * centre of the viewport so text inside stays crisp while reading.
 */
export function ZoomFrame({
  children,
  className = "",
  from = 1.07,
  lift = 14,
  rounded = "rounded-xl",
}: {
  children: ReactNode;
  className?: string;
  from?: number;
  lift?: number;
  rounded?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const compact = useIsCompact();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const active = !reduce && !compact;
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    active ? [from, 1, 1 - (from - 1) * 0.35] : [1, 1, 1],
  );
  const y = useTransform(scrollYProgress, [0, 0.5, 1], active ? [lift, 0, -lift * 0.5] : [0, 0, 0]);

  return (
    <div ref={ref} className={`overflow-hidden ${rounded} ${className}`}>
      <motion.div style={{ scale, y, willChange: "transform" }}>{children}</motion.div>
    </div>
  );
}

/* ------------------------------------------------------------- FocusOnView -- */

/**
 * Viewport-centre focus. Adds `focusClass` while the element owns the middle of
 * the screen and removes it again on the way out, so focus moves smoothly from
 * one section to the next instead of everything staying highlighted at once.
 */
export function FocusOnView({
  children,
  className = "",
  focusClass = "is-focused",
  amount = 0.55,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  focusClass?: string;
  amount?: number;
  as?: "div" | "article" | "li" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const focused = useInView(ref, { amount, once: false });
  const Tag = as as unknown as "div";

  return (
    <Tag
      ref={ref}
      className={`${className} ${focused && !reduce ? focusClass : ""}`}
      data-focused={focused && !reduce ? "true" : "false"}
    >
      {children}
    </Tag>
  );
}

/** Same focus behaviour for icons: strokes re-draw as they reach the centre. */
export function useFocus<T extends HTMLElement>(amount = 0.6) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  const focused = useInView(ref, { amount, once: false });
  return { ref, focused: focused && !reduce };
}
