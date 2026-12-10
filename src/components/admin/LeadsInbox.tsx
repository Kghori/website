"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DraftNote, Pill } from "@/components/ui/primitives";

type Lead = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  message: string;
  source: string | null;
  context: string | null;
  status: string;
  note: string | null;
  createdAt: string;
};

const statuses = ["new", "contacted", "qualified", "archived"];

export function LeadsInbox() {
  const [token, setToken] = useState("");
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [error, setError] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async (t: string) => {
    setState("loading");
    setError("");
    try {
      const res = await fetch(`/api/leads?token=${encodeURIComponent(t)}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setState("error");
        setError(data.error ?? "Could not load inquiries");
        return;
      }
      setLeads(data.rows);
      setState("ready");
    } catch {
      setState("error");
      setError("Network error while contacting the API");
    }
  }, []);

  useEffect(() => {
    const saved = window.sessionStorage.getItem("admin-token");
    if (saved) {
      setToken(saved);
      void load(saved);
    }
  }, [load]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) return;
    window.sessionStorage.setItem("admin-token", token.trim());
    void load(token.trim());
  };

  const setStatus = async (lead: Lead, status: string) => {
    const res = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ id: lead.id, status, note: lead.note }),
    });
    if (res.ok) setLeads((l) => l?.map((x) => (x.id === lead.id ? { ...x, status } : x)) ?? null);
  };

  if (state !== "ready") {
    return (
      <div className="panel mx-auto max-w-md rounded-2xl p-8">
        <span className="inline-flex text-copper">
          <Icon name="lock" size={22} />
        </span>
        <h2 className="mt-5 text-[20px]">Lead inbox</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
          Inquiries submitted through this website are stored in PostgreSQL. Enter the admin token to view them. The
          token is read from the <code className="font-mono text-[12px] text-copper">ADMIN_TOKEN</code> environment
          variable and is kept in this browser tab only.
        </p>
        <form onSubmit={submit} className="mt-6">
          <label htmlFor="admin-token" className="label-mono block text-faint">
            Admin token
          </label>
          <input
            id="admin-token"
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="ADMIN_TOKEN"
            autoComplete="off"
            className="mt-2 w-full border-b border-line-strong bg-transparent py-2.5 text-[15px] outline-none transition-colors focus:border-copper"
          />
          <button
            type="submit"
            disabled={state === "loading" || !token.trim()}
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-soft disabled:translate-y-0 disabled:opacity-60"
          >
            {state === "loading" ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.6px] border-white/40 border-t-white" />
                Loading…
              </>
            ) : (
              <>
                Unlock inbox
                <Icon name="arrow" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
        {state === "error" && (
          <p className="mt-5 flex items-start gap-2 rounded-lg border border-[#d9694a]/45 bg-[#d9694a]/8 px-4 py-3 text-[13px] text-text">
            <Icon name="alert" size={14} className="mt-0.5 shrink-0 text-[#d9694a]" />
            {error}
          </p>
        )}
        <div className="mt-6">
          <DraftNote>
            If ADMIN_TOKEN is not set on the server, the API returns a configuration message instead of data. Set it in
            .env and restart.
          </DraftNote>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
        <div className="flex flex-wrap items-center gap-3">
          <Pill tone="teal" dot>
            {leads?.length ?? 0} inquiries
          </Pill>
          <span className="font-mono text-[11px] text-faint">stored in PostgreSQL · newest first</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void load(token)}
            className="rounded-full border border-line px-4 py-2 text-[13px] text-muted transition-colors hover:border-copper hover:text-copper"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={() => {
              window.sessionStorage.removeItem("admin-token");
              setToken("");
              setLeads(null);
              setState("idle");
            }}
            className="rounded-full border border-line px-4 py-2 text-[13px] text-muted transition-colors hover:border-[#d9694a] hover:text-[#d9694a]"
          >
            Lock
          </button>
        </div>
      </div>

      {leads && leads.length === 0 && (
        <p className="mt-10 rounded-xl border border-dashed border-line-strong px-6 py-12 text-center text-sm text-muted">
          No inquiries stored yet. Submit the form on the contact page to test the full path end to end.
        </p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {leads?.map((lead) => {
          const isOpen = open === lead.id;
          return (
            <li key={lead.id} className="rounded-xl border border-line bg-surface/70">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : lead.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 p-5 text-left"
              >
                <span className="min-w-[180px] flex-1">
                  <span className="block text-[15px] font-semibold">{lead.name}</span>
                  <span className="mt-0.5 block font-mono text-[11px] text-faint">
                    {lead.email}
                    {lead.company ? ` · ${lead.company}` : ""}
                  </span>
                </span>
                <span className="min-w-[160px] flex-1">
                  <span className="block text-[13px] text-muted">{lead.service}</span>
                  <span className="mt-0.5 block font-mono text-[10.5px] text-faint">
                    {lead.budget ?? "budget n/a"} · {lead.timeline ?? "timeline n/a"}
                  </span>
                </span>
                <span className="font-mono text-[10.5px] text-faint">
                  {new Date(lead.createdAt).toLocaleString()}
                </span>
                <Pill tone={lead.status === "new" ? "copper" : lead.status === "qualified" ? "teal" : "muted"} dot={lead.status === "new"}>
                  {lead.status}
                </Pill>
                <Icon name="chevron" size={15} className={`text-faint transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div className="border-t border-line p-5">
                  <p className="label-mono text-faint">Project details</p>
                  <p className="mt-2 whitespace-pre-wrap text-[14px] leading-relaxed text-muted">{lead.message}</p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-faint">
                    <span>source: {lead.source ?? "—"}</span>
                    <span>context: {lead.context ?? "—"}</span>
                    <span>phone: {lead.phone ?? "—"}</span>
                    <span>id: {lead.id.slice(0, 8)}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                    <span className="label-mono mr-2 text-faint">Set status</span>
                    {statuses.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void setStatus(lead, s)}
                        className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors duration-300 ${
                          lead.status === s
                            ? "border-copper bg-copper/12 text-copper"
                            : "border-line text-muted hover:border-line-strong hover:text-text"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                    <a
                      href={`mailto:${lead.email}?subject=${encodeURIComponent(`Re: ${lead.service}`)}`}
                      className="ml-auto inline-flex items-center gap-2 rounded-full bg-copper px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-copper-soft"
                    >
                      <Icon name="mail" size={13} />
                      Reply
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
