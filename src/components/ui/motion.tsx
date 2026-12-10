"use client";

import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { Icon } from "./Icon";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Scroll-triggered reveal with a controlled upward drift. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  once = true,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: reduce ? 0 : 0.75, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Sequential reveal for a list of children. */
export function Stagger({
  children,
  className,
  step = 0.08,
  gap = 0,
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  gap?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      variants={{ show: { transition: { staggerChildren: reduce ? 0 : step, delayChildren: reduce ? 0 : gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that reveals line-by-line behind a mask. */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  as = "div",
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** Semantic element for the headline — use h1 once per page. */
  as?: "div" | "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={`${className ?? ""} ${inView || reduce ? "is-in" : ""} line-mask`}>
      {lines.map((line, i) => (
        <span key={i} className={lineClassName}>
          <span style={{ transitionDelay: reduce ? "0ms" : `${delay + i * 110}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>{}[]#*+=-";

/** Scramble-decode text used on the hero and section eyebrows. */
export function Scramble({
  text,
  className,
  speed = 34,
  startDelay = 120,
}: {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(reduce ? text : "");

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setOut(text);
      return;
    }
    let frame = 0;
    let raf = 0;
    let timer = 0;
    const total = text.length * 3 + 12;
    const tick = () => {
      frame += 1;
      const progress = frame / 3;
      const next = text
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < progress) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setOut(next);
      if (frame < total) {
        timer = window.setTimeout(() => {
          raf = requestAnimationFrame(tick);
        }, speed);
      } else {
        setOut(text);
      }
    };
    timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, startDelay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [inView, reduce, text, speed, startDelay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out || text}</span>
    </span>
  );
}

/**
 * Icon that re-draws its strokes whenever `name` changes — used for the
 * sequential service highlighting in the capabilities section.
 */
export function DrawIcon({
  name,
  size = 26,
  className = "",
  active = true,
}: {
  name: Parameters<typeof Icon>[0]["name"];
  size?: number;
  className?: string;
  active?: boolean;
}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(false);
    const raf = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(raf);
  }, [name]);
  return (
    <span className={`${on && active ? "is-active" : ""} inline-flex ${className}`}>
      <Icon key={name} name={name} size={size} animate />
    </span>
  );
}

/**
 * Returns the index of the element (by id) that currently owns the reading
 * line of the viewport. Drives sequential section highlighting.
 */
export function useActiveIndex(ids: string[], line = 0.4) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.innerHeight * line;
      let current = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) current = i;
      });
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
  }, [ids, line]);
  return active;
}
