"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { MaskLines, Reveal, Scramble } from "@/components/ui/motion";
import { Emphasis } from "@/components/ui/motion-extras";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/company";
import { technologies } from "@/data/site";
import { Marquee } from "@/components/ui/primitives";

const LOOP = [
  { label: "Discovery", hot: false },
  { label: "Spec", hot: false },
  { label: "Design", hot: false },
  { label: "Build", hot: false },
  { label: "Test", hot: false },
  { label: "Ship", hot: false },
  { label: "Support", hot: true },
  { label: "Evolve", hot: true },
];

function DeliveryLoop() {
  const [drawn, setDrawn] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setDrawn(true), 260);
    return () => window.clearTimeout(t);
  }, []);

  const path = "M70 44H370Q410 44 410 84V124Q410 164 370 164H70Q30 164 30 124V84Q30 44 70 44";

  return (
    <div className="delivery-visual">
      <div className="delivery-surface">
        <p className="delivery-eyebrow label-mono">The part most agencies skip</p>
        <div className="delivery-heading">
          <p className="delivery-title">
            Continuous
            <br />
            development
          </p>
          <Icon name="support" size={32} />
        </div>

        <div className="delivery-map">
          <svg viewBox="0 0 440 224" fill="none" aria-hidden="true">
            <path d={path} stroke="white" strokeOpacity="0.2" strokeWidth="1.4" />
            <path
              d={path}
              stroke="white"
              strokeWidth="1.4"
              pathLength={1}
              style={{
                strokeDasharray: 1,
                strokeDashoffset: drawn || reduce ? 0 : 1,
                transition: "stroke-dashoffset 2.4s cubic-bezier(0.65,0,0.35,1)",
                opacity: 0.65,
              }}
            />
            <circle className="delivery-orbit-dot" r="3.5" fill="white">
              <animateMotion path={path} dur="22s" repeatCount="indefinite" />
            </circle>
            <path d="m217 40 5 4-5 4M222 160l-5 4 5 4" stroke="white" strokeWidth="1.5" />
          </svg>
          {LOOP.map((n, i) => (
            <span
              key={n.label}
              className="delivery-step"
              data-hot={n.hot}
              style={{ left: `${16 + (i < 4 ? i : 7 - i) * 22.7}%`, top: `${i < 4 ? 24 : 78}%` }}
            >
              <span className="delivery-point" aria-hidden="true" />
              {n.label}
            </span>
          ))}
        </div>
        <p className="delivery-status caret font-mono">sprint 14 · staging deployed</p>
      </div>

      <div className="delivery-notes">
        <div className="delivery-note drift" style={{ animationDelay: "0.4s" }}>
          <span className="label-mono">
            <Icon name="check" size={12} />
            ticket #482 · closed
          </span>
          <p>Follow-up bug fixed, with a regression test.</p>
        </div>
        <div className="delivery-note drift">
          <span className="label-mono">
            <Icon name="arrowUpRight" size={12} />
            release · v2.14
          </span>
          <p>Inventory module shipped after client review.</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero-section relative overflow-hidden">
      <div className="hero-content relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="hero-layout">
          <div className="hero-copy">
            <Scramble text="CUSTOM SOFTWARE · CRM · ERP" className="hero-eyebrow label-mono" />
            <MaskLines
              as="h1"
              className="hero-headline font-display"
              lines={[
                <>We build business</>,
                <>software — then</>,
                <>
                  we <span className="text-copper">stay on it.</span>
                </>,
              ]}
            />
            <Reveal delay={0.35}>
              <Emphasis
                as="p"
                className="hero-description text-muted"
                text={`${company.name} builds CRM, ERP, web and mobile software — and keeps developing it after launch.`}
              />
            </Reveal>
            <Reveal delay={0.5} className="hero-actions flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-md bg-copper text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-soft"
              >
                Request a project
                <Icon name="arrow" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2.5 rounded-md border border-line-strong text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-copper hover:text-copper"
              >
                See CRM & ERP work
                <Icon name="arrowUpRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.2} y={30}>
            <DeliveryLoop />
          </Reveal>
        </div>

        <Reveal delay={0.62} className="hero-proof">
          {[
            { k: "Who we help", v: "Startups, SMEs and product companies" },
            { k: "Problems we solve", v: "Scattered data, manual hand-offs, tools that do not fit" },
            { k: "How we work", v: "Written spec, then working software every sprint" },
            { k: "After launch", v: "Tickets, modules and fixes from the same team" },
          ].map((r) => (
            <div key={r.k} className="flex gap-3">
              <Icon name="check" size={14} className="shrink-0 text-copper" />
              <p>
                <span className="font-medium text-text">{r.k}</span>
                <span className="text-muted"> — {r.v}</span>
              </p>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="technology-band">
        <div className="technology-band-inner mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="label-mono text-faint">Technologies we work in</p>
          <Marquee items={technologies} />
        </div>
      </div>
    </section>
  );
}
