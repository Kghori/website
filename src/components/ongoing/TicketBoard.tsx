"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/motion";
import { Icon } from "@/components/ui/Icon";

type Ticket = { id: string; title: string; tag: string; tone: "copper" | "teal" | "muted"; points: string };

const columns: { key: string; label: string; hint: string; tickets: Ticket[] }[] = [
  {
    key: "backlog",
    label: "Backlog",
    hint: "Prioritised with you",
    tickets: [
      { id: "T-482", title: "Export pipeline report to CSV with saved filters", tag: "enhancement", tone: "copper", points: "3 pts" },
      { id: "T-486", title: "Warehouse B stock valuation method", tag: "new module", tone: "teal", points: "8 pts" },
      { id: "T-491", title: "Bulk reassign open leads when a rep leaves", tag: "enhancement", tone: "copper", points: "2 pts" },
    ],
  },
  {
    key: "progress",
    label: "In progress",
    hint: "This sprint",
    tickets: [
      { id: "T-479", title: "Follow-up reminder firing twice for snoozed tasks", tag: "bug", tone: "muted", points: "2 pts" },
      { id: "T-481", title: "Purchase approval hierarchy — two levels", tag: "feature", tone: "copper", points: "5 pts" },
    ],
  },
  {
    key: "review",
    label: "In review",
    hint: "Your acceptance pass",
    tickets: [
      { id: "T-474", title: "Order dispatch status history per item", tag: "feature", tone: "copper", points: "5 pts" },
      { id: "T-476", title: "Slow customer list query — index + pagination", tag: "performance", tone: "teal", points: "3 pts" },
    ],
  },
];

const toneClass: Record<Ticket["tone"], string> = {
  copper: "border-copper/45 text-copper",
  teal: "border-teal/45 text-teal",
  muted: "border-line-strong text-muted",
};

export function TicketBoard() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {columns.map((col, ci) => (
        <Reveal key={col.key} delay={ci * 0.08}>
          <div className="h-full rounded-xl border border-line bg-surface/60 p-4">
            <div className="flex items-baseline justify-between">
              <p className="label-mono text-text">{col.label}</p>
              <span className="font-mono text-[10px] text-faint">{col.tickets.length}</span>
            </div>
            <p className="mt-1 font-mono text-[10px] text-faint">{col.hint}</p>
            <ul className="mt-4 space-y-2.5">
              {col.tickets.map((t, i) => {
                const on = active === t.id;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(t.id)}
                      onFocus={() => setActive(t.id)}
                      onMouseLeave={() => setActive(null)}
                      onBlur={() => setActive(null)}
                      className={`w-full rounded-lg border bg-surface p-3 text-left transition-all duration-400 ${
                        on ? "-translate-y-0.5 border-copper/50" : "border-line"
                      }`}
                      style={{ transitionDelay: `${i * 30}ms` }}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-faint">{t.id}</span>
                        <span className={`rounded border px-1.5 py-0.5 font-mono text-[9px] ${toneClass[t.tone]}`}>
                          {t.tag}
                        </span>
                      </span>
                      <span className="mt-2 block text-[12.5px] leading-snug text-text">{t.title}</span>
                      <span
                        className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-muted transition-opacity duration-300"
                        style={{ opacity: on ? 1 : 0.55 }}
                      >
                        <Icon name="clock" size={11} />
                        {t.points}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
