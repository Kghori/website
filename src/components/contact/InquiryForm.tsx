"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { services } from "@/data/services";
import { company } from "@/lib/company";
import { Icon } from "@/components/ui/Icon";

const companyName = company.name;

const budgets = [
  "Not decided yet",
  "Under 5,000 USD",
  "5,000 – 15,000 USD",
  "15,000 – 40,000 USD",
  "40,000 – 100,000 USD",
  "Above 100,000 USD",
];

const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "3 – 6 months",
  "Exploring, no date yet",
];

const serviceOptions = [...services.map((s) => s.name), "Something else / not sure"];

type Fields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
};

const empty: Fields = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
};

type Status = "idle" | "loading" | "success" | "error";

export function InquiryForm({
  defaultService,
  defaultContext,
  source = "/contact",
}: {
  defaultService?: string;
  defaultContext?: string;
  source?: string;
}) {
  const [values, setValues] = useState<Fields>(empty);
  const [queryService, setQueryService] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [reference, setReference] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);

  // Read the contextual ?service= param on the client so the form itself is
  // fully server-rendered (no Suspense fallback, indexable and no-JS friendly).
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted) setQueryService(wanted);
  }, []);

  const resolvedService = useMemo(() => {
    const wanted = defaultService ?? queryService;
    if (!wanted) return "";
    const match = serviceOptions.find((o) => o.toLowerCase() === wanted.toLowerCase());
    return match ?? (wanted.length > 2 ? wanted : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultService, queryService]);

  useEffect(() => {
    if (resolvedService) setValues((v) => ({ ...v, service: resolvedService }));
  }, [resolvedService]);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = (v: Fields) => {
    const e: Record<string, string> = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email.trim())) e.email = "Enter a valid business email address";
    if (!v.service) e.service = "Select the service you need";
    if (v.message.trim().length < 20) e.message = "Please add at least 20 characters about the requirement";
    if (v.message.trim().length > 4000) e.message = "Please keep it under 4000 characters";
    if (!v.consent) e.consent = "Please confirm we may contact you about this inquiry";
    return e;
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError("");
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      const first = document.getElementById(`field-${Object.keys(found)[0]}`);
      first?.focus();
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company: values.company || undefined,
          phone: values.phone || undefined,
          budget: values.budget || undefined,
          timeline: values.timeline || undefined,
          source,
          context: defaultContext,
          website: honeypot.current?.value ?? "",
        }),
      });
      const data = (await res.json()) as { ok: boolean; id?: string; error?: string; errors?: { path: string; message: string }[] };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFormError(data.error ?? "Something went wrong. Please try again.");
        if (data.errors?.length) {
          setErrors(Object.fromEntries(data.errors.map((e) => [e.path, e.message])));
        }
        return;
      }

      setStatus("success");
      setReference(data.id ? data.id.slice(0, 6).toUpperCase() : "RECEIVED");
    } catch {
      setStatus("error");
      setFormError("Network error — your inquiry was not sent. Please try again.");
    }
  };

  const inputClass = (key: string) =>
    `w-full border-b bg-transparent px-0.5 py-2.5 text-[15px] text-text outline-none transition-colors duration-300 placeholder:text-faint ${
      errors[key] ? "border-[#d9694a]" : "border-line-strong focus:border-copper"
    }`;

  const labelClass = "label-mono block text-faint";

  if (status === "success") {
    return (
      <div className="panel rounded-2xl p-8 sm:p-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-teal/50 bg-teal/10 text-teal">
          <Icon name="check" size={24} />
        </span>
        <h2 className="mt-6 text-[clamp(1.5rem,3vw,2.1rem)]">Inquiry received.</h2>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
          Your inquiry is stored with reference{" "}
          <span className="font-mono text-copper">{reference}</span>. An engineer reads every inquiry and replies to{" "}
          <span className="text-text">{values.email}</span>.
        </p>
        <dl className="mt-7 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
          {[
            { k: "Service requested", v: values.service },
            { k: "Timeline", v: values.timeline || "Not specified" },
            { k: "Budget range", v: values.budget || "Not specified" },
            { k: "Company", v: values.company || "Not specified" },
          ].map((r) => (
            <div key={r.k}>
              <dt className="label-mono text-faint">{r.k}</dt>
              <dd className="mt-1.5 text-[14px] text-text">{r.v}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => {
            setValues({ ...empty, service: resolvedService });
            setStatus("idle");
            setReference("");
          }}
          className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-copper underline-grow"
        >
          Send another inquiry
          <Icon name="arrow" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="inquiry-form panel rounded-2xl p-6 sm:p-8">
      <p ref={liveRef} aria-live="polite" className="sr-only">
        {status === "error" ? formError : ""}
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="field-name">
            Your name *
          </label>
          <input
            id="field-name"
            name="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => setErrors((er) => ({ ...er, name: validate(values).name ?? "" }))}
            className={inputClass("name")}
            placeholder="Full name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
          />
          {errors.name && (
            <p id="err-name" className="mt-1.5 font-mono text-[11px] text-[#d9694a]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="field-email">
            Business email *
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass("email")}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 font-mono text-[11px] text-[#d9694a]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="field-company">
            Company
          </label>
          <input
            id="field-company"
            name="company"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            className={inputClass("company")}
            placeholder="Company name"
            autoComplete="organization"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="field-phone">
            Phone / WhatsApp (optional)
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass("phone")}
            placeholder="+00 000 000 0000"
            autoComplete="tel"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="field-service">
            Service requirement *
          </label>
          <div className="relative">
            <select
              id="field-service"
              name="service"
              value={values.service}
              onChange={(e) => set("service", e.target.value)}
              className={`${inputClass("service")} cursor-pointer appearance-none pr-6`}
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? "err-service" : undefined}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o} value={o} className="bg-surface text-text">
                  {o}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={14} className="pointer-events-none absolute right-1 top-3.5 text-faint" />
          </div>
          {errors.service && (
            <p id="err-service" className="mt-1.5 font-mono text-[11px] text-[#d9694a]">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="field-budget">
            Budget range
          </label>
          <div className="relative">
            <select
              id="field-budget"
              name="budget"
              value={values.budget}
              onChange={(e) => set("budget", e.target.value)}
              className={`${inputClass("budget")} cursor-pointer appearance-none pr-6`}
            >
              <option value="">Prefer not to say</option>
              {budgets.map((b) => (
                <option key={b} value={b} className="bg-surface text-text">
                  {b}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={14} className="pointer-events-none absolute right-1 top-3.5 text-faint" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="field-timeline">
            Desired timeline
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {timelines.map((t) => {
              const on = values.timeline === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => set("timeline", on ? "" : t)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-2 text-[13px] transition-all duration-300 ${
                    on
                      ? "border-copper bg-copper/12 text-copper"
                      : "border-line text-muted hover:border-line-strong hover:text-text"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="field-message">
            Project details *
          </label>
          <textarea
            id="field-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${inputClass("message")} resize-y`}
            placeholder="What needs to be built or improved? Which systems are involved, who uses them, and what is not working today?"
            aria-invalid={!!errors.message}
            aria-describedby="hint-message"
          />
          <p id="hint-message" className="mt-1.5 flex justify-between gap-4 font-mono text-[11px] text-faint">
            <span className={errors.message ? "text-[#d9694a]" : undefined}>{errors.message || "The more context, the better the first reply."}</span>
            <span>{values.message.trim().length}/4000</span>
          </p>
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id="field-consent"
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--c-copper)]"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "err-consent" : undefined}
            />
            <span className="text-[13px] leading-relaxed text-muted">
              I agree that {companyName} may store these details and contact me about this inquiry. See the{" "}
              <a href="/legal/privacy" className="text-copper underline-grow">
                privacy policy
              </a>{" "}
              for how data is handled.
            </span>
          </label>
          {errors.consent && (
            <p id="err-consent" className="mt-1.5 font-mono text-[11px] text-[#d9694a]">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="field-website">Leave this field empty</label>
        <input id="field-website" ref={honeypot} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {formError && (
        <p className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#d9694a]/45 bg-[#d9694a]/8 px-4 py-3 text-[13.5px] text-text">
          <Icon name="alert" size={15} className="mt-0.5 shrink-0 text-[#d9694a]" />
          {formError}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex items-center gap-2.5 rounded-full bg-copper px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-soft disabled:translate-y-0 disabled:opacity-70"
        >
          {status === "loading" ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.6px] border-white/40 border-t-white" />
              Sending inquiry…
            </>
          ) : (
            <>
              Send inquiry
              <Icon name="arrow" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>
        <p className="font-mono text-[11px] leading-relaxed text-faint">
          Stored in our inquiry database · no third-party marketing
        </p>
      </div>
    </form>
  );
}
