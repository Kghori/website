"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

/* ------------------------------------------------------------------ frame -- */

function AppFrame({
  label,
  children,
  tone = "copper",
  className = "",
}: {
  label: string;
  children: (active: boolean) => ReactNode;
  tone?: "copper" | "teal";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { once: true, margin: "-14% 0px" });
  const accent = tone === "teal" ? "var(--c-teal)" : "var(--c-copper)";

  return (
    <div
      ref={ref}
      className={`product-frame panel overflow-hidden rounded-xl ${active ? "is-active" : ""} ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/70 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
        </span>
        <span className="label-mono text-faint">{label}</span>
        <span className="ml-auto flex items-center gap-2 label-mono text-faint">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          staging
        </span>
      </div>
      <div className="bg-surface">{children(active)}</div>
      <p className="border-t border-dashed border-line bg-surface-2/40 px-4 py-2 font-mono text-[10px] leading-relaxed text-faint">
        Illustrative interface rendered in code — swap in verified client screenshots before publication.
      </p>
    </div>
  );
}

const Row = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`flex items-center gap-2 ${className}`}>{children}</div>
);

const Chip = ({ children, active }: { children: ReactNode; active?: boolean }) => (
  <span
    className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] ${
      active ? "bg-copper/15 text-copper" : "bg-surface-2 text-faint"
    }`}
  >
    {children}
  </span>
);

function Sidebar({ items, activeIdx = 0 }: { items: string[]; activeIdx?: number }) {
  return (
    <div className="hidden w-[112px] shrink-0 flex-col gap-1 border-r border-line bg-surface-2/40 p-2.5 sm:flex">
      {items.map((item, i) => (
        <span
          key={item}
          className={`rounded px-2 py-1.5 font-mono text-[9.5px] leading-tight transition-colors duration-700 ${
            i === activeIdx ? "bg-copper/12 text-copper" : "text-faint"
          }`}
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function Bar({ v, active, delay = 0, tone }: { v: number; active: boolean; delay?: number; tone?: string }) {
  return (
    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
      <div
        className="h-full rounded-full transition-[width] duration-1000 ease-out"
        style={{
          width: active ? `${v}%` : "0%",
          transitionDelay: `${delay}ms`,
          background: tone ?? "var(--c-copper)",
        }}
      />
    </div>
  );
}

function Spark({ active, points, tone }: { active: boolean; points: number[]; tone?: string }) {
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${(i / (points.length - 1)) * 100},${34 - p * 30}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 34" className="h-9 w-full" preserveAspectRatio="none" aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke={tone ?? "var(--c-copper)"}
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: active ? 0 : 1,
          transition: "stroke-dashoffset 1.5s cubic-bezier(0.65,0,0.35,1) 0.2s",
        }}
      />
    </svg>
  );
}

/* -------------------------------------------------------------------- CRM -- */

export function CrmPreview() {
  return (
    <AppFrame label="crm / sales-pipeline">
      {(a) => (
        <div className="flex min-h-[300px]">
          <Sidebar items={["Dashboard", "Leads", "Pipeline", "Follow-ups", "Tasks", "Reports"]} activeIdx={2} />
          <div className="flex-1 p-3">
            <Row className="justify-between">
              <span className="font-display text-[13px] font-bold">Pipeline — Q3</span>
              <Row>
                <Chip active>7 open stages</Chip>
                <Chip>2 overdue</Chip>
              </Row>
            </Row>
            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                { s: "New lead", n: 18, v: 72 },
                { s: "Qualified", n: 11, v: 54 },
                { s: "Proposal", n: 6, v: 38 },
                { s: "Won", n: 4, v: 24 },
              ].map((col, i) => (
                <div
                  key={col.s}
                  className="rounded-lg border border-line bg-surface-2/40 p-2 transition-all duration-700"
                  style={{ opacity: a ? 1 : 0, transform: a ? "none" : "translateY(10px)", transitionDelay: `${i * 110}ms` }}
                >
                  <span className="label-mono text-faint">{col.s}</span>
                  <p className="mt-1 font-display text-lg font-bold">{col.n}</p>
                  <div className="mt-1.5 flex gap-1">
                    {[0, 1, 2].map((c) => (
                      <span
                        key={c}
                        className="h-6 w-full rounded bg-copper/25 transition-all duration-700"
                        style={{
                          opacity: a ? 0.35 + c * 0.22 : 0,
                          transform: a ? "scaleY(1)" : "scaleY(0.2)",
                          transitionDelay: `${300 + i * 110 + c * 90}ms`,
                          transformOrigin: "bottom",
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 font-mono text-[9px] text-faint">{col.v}% of value</p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-2 lg:grid-cols-[1.6fr_1fr]">
              <div className="rounded-lg border border-line p-2.5">
                <Row className="justify-between">
                  <span className="label-mono text-faint">Follow-ups due today</span>
                  <Chip active>auto-escalation on</Chip>
                </Row>
                {[
                  { n: "R. Mehta — Acme Traders", t: "Call · 11:30", s: "Proposal" },
                  { n: "S. Iqbal — Vertex Logistics", t: "Email · 14:00", s: "Qualified" },
                  { n: "D. Fernandes — Kite Retail", t: "Meeting · 16:45", s: "New lead" },
                ].map((r, i) => (
                  <Row
                    key={r.n}
                    className="mt-2 justify-between rounded border border-line/70 bg-surface-2/30 px-2 py-1.5 transition-opacity duration-700"
                  >
                    <span style={{ opacity: a ? 1 : 0, transitionDelay: `${500 + i * 120}ms` }} className="flex-1">
                      <span className="block text-[10.5px] text-text">{r.n}</span>
                      <span className="block font-mono text-[9px] text-faint">{r.t}</span>
                    </span>
                    <Chip>{r.s}</Chip>
                  </Row>
                ))}
              </div>
              <div className="rounded-lg border border-line p-2.5">
                <span className="label-mono text-faint">Source conversion</span>
                <div className="mt-2 space-y-2">
                  {[
                    { l: "Referral", v: 82 },
                    { l: "Website form", v: 61 },
                    { l: "WhatsApp", v: 44 },
                    { l: "Import", v: 27 },
                  ].map((r, i) => (
                    <Row key={r.l}>
                      <span className="w-16 font-mono text-[9px] text-muted">{r.l}</span>
                      <Bar v={r.v} active={a} delay={600 + i * 130} />
                    </Row>
                  ))}
                </div>
                <div className="mt-3">
                  <Spark active={a} points={[0.2, 0.35, 0.3, 0.55, 0.5, 0.75, 0.9]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppFrame>
  );
}

/* -------------------------------------------------------------------- ERP -- */

export function ErpPreview() {
  return (
    <AppFrame label="erp / inventory-control" tone="teal">
      {(a) => (
        <div className="flex min-h-[300px]">
          <Sidebar items={["Inventory", "Products", "Purchase", "Sales", "Orders", "Reports", "Users"]} />
          <div className="flex-1 p-3">
            <Row className="justify-between">
              <span className="font-display text-[13px] font-bold">Stock position — Warehouse A</span>
              <Row>
                <Chip>3 low stock</Chip>
                <Chip active>ledger synced</Chip>
              </Row>
            </Row>
            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                { l: "SKUs", n: "1,284", d: "+36 this month" },
                { l: "Open POs", n: "17", d: "4 awaiting GRN" },
                { l: "Orders today", n: "42", d: "38 dispatched" },
                { l: "Stock value", n: "—", d: "[TO CONFIRM]" },
              ].map((k, i) => (
                <div
                  key={k.l}
                  className="rounded-lg border border-line bg-surface-2/40 p-2.5 transition-all duration-700"
                  style={{ opacity: a ? 1 : 0, transform: a ? "none" : "translateY(8px)", transitionDelay: `${i * 90}ms` }}
                >
                  <span className="label-mono text-faint">{k.l}</span>
                  <p className="mt-1 font-display text-lg font-bold">{k.n}</p>
                  <p className="font-mono text-[9px] text-faint">{k.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 overflow-hidden rounded-lg border border-line">
              <Row className="border-b border-line bg-surface-2/50 px-2.5 py-1.5">
                <span className="w-[26%] label-mono text-faint">Product</span>
                <span className="w-[16%] label-mono text-faint">Batch</span>
                <span className="flex-1 label-mono text-faint">On hand</span>
                <span className="w-[22%] label-mono text-faint">Status</span>
              </Row>
              {[
                { p: "Hydraulic seal kit 42mm", b: "B-118", v: 88, s: "OK" },
                { p: "Bearing 6204-2RS", b: "B-207", v: 62, s: "OK" },
                { p: "Drive belt B-51", b: "B-091", v: 21, s: "Low" },
                { p: "Control valve 3/4in", b: "B-144", v: 9, s: "Reorder" },
                { p: "Filter cartridge FC-9", b: "B-233", v: 74, s: "OK" },
              ].map((r, i) => (
                <Row
                  key={r.p}
                  className="border-b border-line/60 px-2.5 py-2 transition-all duration-700 last:border-0"
                >
                  <span
                    className="w-[26%] truncate text-[10.5px] text-text"
                    style={{ opacity: a ? 1 : 0, transitionDelay: `${300 + i * 90}ms` }}
                  >
                    {r.p}
                  </span>
                  <span className="w-[16%] font-mono text-[9px] text-faint">{r.b}</span>
                  <span className="flex flex-1 items-center gap-2">
                    <Bar v={r.v} active={a} delay={400 + i * 100} tone={r.v < 30 ? "#d9694a" : "var(--c-teal)"} />
                    <span className="w-6 text-right font-mono text-[9px] text-muted">{r.v}</span>
                  </span>
                  <span className="w-[22%]">
                    <Chip active={r.s !== "OK"}>{r.s}</Chip>
                  </span>
                </Row>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppFrame>
  );
}

/* ----------------------------------------------------------------- Portal -- */

export function PortalPreview() {
  return (
    <AppFrame label="portal / job-management">
      {(a) => (
        <div className="flex min-h-[280px]">
          <Sidebar items={["Requests", "Job sheets", "Documents", "Team", "Reports"]} activeIdx={1} />
          <div className="flex-1 p-3">
            <Row className="justify-between">
              <span className="font-display text-[13px] font-bold">Job #2291 — Site survey</span>
              <Row>
                <Chip active>client-visible</Chip>
                <Chip>stage 3 of 5</Chip>
              </Row>
            </Row>
            <div className="mt-3 flex items-center gap-1">
              {["Received", "Assigned", "In progress", "Review", "Closed"].map((s, i) => (
                <div key={s} className="flex flex-1 flex-col gap-1.5">
                  <span
                    className="h-1 rounded-full transition-all duration-700"
                    style={{
                      background: i <= 2 ? "var(--c-copper)" : "var(--c-surface-2)",
                      opacity: a ? 1 : 0,
                      transitionDelay: `${i * 120}ms`,
                    }}
                  />
                  <span className={`font-mono text-[8.5px] ${i <= 2 ? "text-muted" : "text-faint"}`}>{s}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-2 lg:grid-cols-2">
              <div className="rounded-lg border border-line p-2.5">
                <span className="label-mono text-faint">Internal job sheet</span>
                {[
                  { l: "Assigned to", v: "Field team 2" },
                  { l: "Time logged", v: "6h 20m" },
                  { l: "Documents", v: "4 attached" },
                ].map((r) => (
                  <Row key={r.l} className="mt-1.5 justify-between">
                    <span className="font-mono text-[9px] text-muted">{r.l}</span>
                    <span className="text-[10.5px] text-text">{r.v}</span>
                  </Row>
                ))}
              </div>
              <div className="rounded-lg border border-line p-2.5">
                <span className="label-mono text-faint">Client timeline</span>
                {[
                  "Request received — auto acknowledgement sent",
                  "Survey scheduled for Thursday",
                  "Photos uploaded and shared with client",
                ].map((t, i) => (
                  <p
                    key={t}
                    className="mt-1.5 border-l border-line pl-2 text-[10px] leading-relaxed text-muted transition-opacity duration-700"
                    style={{ opacity: a ? 1 : 0, transitionDelay: `${400 + i * 130}ms` }}
                  >
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppFrame>
  );
}

/* ----------------------------------------------------------------- Mobile -- */

export function MobilePreview() {
  return (
    <AppFrame label="field-app / offline-capture">
      {(a) => (
        <div className="flex justify-center gap-4 p-4">
          <div className="w-[168px] rounded-[22px] border border-line-strong bg-surface-2/50 p-2.5">
            <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-line-strong" />
            <span className="label-mono text-faint">Visit capture</span>
            {["Customer", "Outcome", "Photo", "Signature"].map((f, i) => (
              <div
                key={f}
                className="mt-2 rounded border border-line bg-surface px-2 py-1.5 transition-all duration-700"
                style={{ opacity: a ? 1 : 0, transform: a ? "none" : "translateY(6px)", transitionDelay: `${i * 110}ms` }}
              >
                <span className="block font-mono text-[8.5px] text-faint">{f}</span>
                <span className="mt-1 block h-1.5 w-full rounded-full bg-surface-2">
                  <span
                    className="block h-full rounded-full bg-copper transition-all duration-1000"
                    style={{ width: a ? `${[80, 60, 100, 45][i]}%` : "0%", transitionDelay: `${400 + i * 110}ms` }}
                  />
                </span>
              </div>
            ))}
            <div className="mt-2.5 rounded border border-dashed border-copper/40 px-2 py-1.5">
              <span className="font-mono text-[8.5px] text-copper">offline · 3 queued</span>
            </div>
          </div>
          <div className="hidden w-[168px] flex-col gap-2 sm:flex">
            <div className="rounded-lg border border-line p-2.5">
              <span className="label-mono text-faint">Sync queue</span>
              {["visit_2291", "photo_8842", "sig_1190"].map((q, i) => (
                <Row key={q} className="mt-1.5 justify-between">
                  <span className="font-mono text-[9px] text-muted">{q}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-colors duration-700"
                    style={{ background: a ? "var(--c-teal)" : "var(--c-line-strong)", transitionDelay: `${500 + i * 200}ms` }}
                  />
                </Row>
              ))}
            </div>
            <div className="rounded-lg border border-line p-2.5">
              <span className="label-mono text-faint">Due follow-ups</span>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted">2 assigned to you today</p>
              <div className="mt-2">
                <Spark active={a} points={[0.3, 0.5, 0.45, 0.7, 0.6, 0.85]} />
              </div>
            </div>
          </div>
        </div>
      )}
    </AppFrame>
  );
}

export const previews = {
  crm: CrmPreview,
  erp: ErpPreview,
  portal: PortalPreview,
  mobile: MobilePreview,
} as const;

export type PreviewKey = keyof typeof previews;

/**
 * Single component export so server pages can render any preview through a
 * valid client reference (plain object exports cannot cross the RSC boundary).
 */
export function PreviewByKey({ name }: { name: PreviewKey }) {
  const Preview = previews[name] ?? PortalPreview;
  return <Preview />;
}
