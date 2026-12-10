import type { IconKey } from "./services";

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Ongoing", href: "/ongoing-development" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
];

/** Sections tracked by the homepage scroll rail. */
export const homeSections = [
  { id: "top", label: "Intro" },
  { id: "capabilities", label: "Capabilities" },
  { id: "crm-erp", label: "CRM & ERP" },
  { id: "ongoing", label: "Ongoing" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "voices", label: "Clients" },
  { id: "faq", label: "FAQ" },
  { id: "start", label: "Start" },
];

export const technologies = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "PostgreSQL",
  "Drizzle ORM",
  "Python",
  "FastAPI",
  "React Native",
  "Flutter",
  "Tailwind CSS",
  "Docker",
  "Redis",
  "REST & Webhooks",
  "CI/CD",
  "AWS",
  "Figma",
];

/** Why choose us — genuine strengths, not slogans. */
export const differentiators: { icon: IconKey; title: string; body: string }[] = [
  {
    icon: "support",
    title: "We stay after launch",
    body: "Most work continues for years — modules, tickets and fixes from the team that built it.",
  },
  {
    icon: "core",
    title: "Requirements before code",
    body: "A written spec, data model and agreed screens come first.",
  },
  {
    icon: "data",
    title: "We work in existing systems",
    body: "Takeovers, extensions and fixes for software someone else built.",
  },
  {
    icon: "shield",
    title: "Honest status labels",
    body: "Every project says whether it is a client product or an internal one.",
  },
];

export const processStages = [
  {
    n: "01",
    title: "Discovery",
    duration: "3–7 days",
    body: "We meet the people doing the work: process, data and approvals.",
    outputs: ["Process map", "Pain-point list", "System inventory"],
    icon: "core" as IconKey,
  },
  {
    n: "02",
    title: "Requirements & scope",
    duration: "1–2 weeks",
    body: "Spec, data model, screen list and module order — written and signed off.",
    outputs: ["Functional spec", "Schema draft", "Module priority"],
    icon: "data" as IconKey,
  },
  {
    n: "03",
    title: "Agreement & milestones",
    duration: "2–4 days",
    body: "Scope, timeline, milestones and terms confirmed in writing.",
    outputs: ["Milestone plan", "Review schedule", "Engagement terms"],
    icon: "shield" as IconKey,
  },
  {
    n: "04",
    title: "UI/UX design",
    duration: "1–3 weeks",
    body: "Flows and screens, including empty, error and permission states.",
    outputs: ["Flows", "Screen designs", "Component library"],
    icon: "design" as IconKey,
  },
  {
    n: "05",
    title: "Development sprints",
    duration: "Ongoing",
    body: "Two-week sprints on staging. Working software every sprint.",
    outputs: ["Staging build", "Sprint demo", "Ticket board"],
    icon: "core" as IconKey,
  },
  {
    n: "06",
    title: "Testing & review",
    duration: "Per sprint",
    body: "Functional and regression testing, then your acceptance pass.",
    outputs: ["Test report", "Acceptance sign-off", "Known-issue list"],
    icon: "shield" as IconKey,
  },
  {
    n: "07",
    title: "Launch & handover",
    duration: "1 week",
    body: "Deployment, data migration, training, docs and monitoring.",
    outputs: ["Production deploy", "Docs", "Training"],
    icon: "web" as IconKey,
  },
  {
    n: "08",
    title: "Ongoing development",
    duration: "Standing",
    body: "A retained board for features, fixes, performance and new modules.",
    outputs: ["Ticket board", "Monthly review", "Roadmap updates"],
    icon: "support" as IconKey,
  },
];

export const ongoingCapabilities: { icon: IconKey; title: string; body: string }[] = [
  { icon: "support", title: "Development tickets", body: "One shared board, prioritised together." },
  { icon: "core", title: "New features", body: "Planned enhancements on the existing architecture." },
  { icon: "data", title: "New modules", body: "A CRM gains invoicing. An ERP gains production." },
  { icon: "shield", title: "Bug fixing", body: "Reproduced, fixed and covered by a regression test." },
  { icon: "clock", title: "Performance", body: "Slow queries and infrastructure cost reviewed on schedule." },
  { icon: "web", title: "Maintenance", body: "Dependencies, backups, SSL, monitoring and patches." },
  { icon: "erp", title: "Project takeover", body: "Audit first, stabilise second, restructure only with a plan." },
  { icon: "crm", title: "Continuous updates", body: "A roadmap shipped in small, reversible steps." },
];

export const engagementModels = [
  {
    name: "Fixed milestone build",
    for: "A defined CRM, ERP, portal or app.",
    body: "Scope agreed in writing, delivered against milestones with a demo each.",
    best: ["New builds", "Clear requirements", "Budget certainty"],
  },
  {
    name: "Ongoing retainer",
    for: "A product already in production.",
    body: "Monthly engineering hours on a shared ticket board.",
    best: ["Feature pipelines", "Maintenance", "Existing codebases"],
  },
  {
    name: "Dedicated team extension",
    for: "Product companies with a roadmap.",
    body: "Our engineers work inside your process, board and review cycle.",
    best: ["SaaS roadmaps", "Multi-product teams", "Scaling delivery"],
  },
];

export const faqs = [
  {
    q: "Do you take over an app someone else built?",
    a: "Yes. We audit the code and database, give you a written findings report, then stabilise before proposing changes.",
  },
  {
    q: "What happens after launch?",
    a: "It moves to a standing ticket board for bugs, features, performance and new modules.",
  },
  {
    q: "Do you build CRM and ERP from scratch or customise existing tools?",
    a: "Both. If a packaged tool fits your process, we say so. We build custom when it does not.",
  },
  {
    q: "Can we start with something small?",
    a: "Yes. Discovery gives you a process map, functional spec and data model you can take anywhere.",
  },
  {
    q: "How does communication work during a build?",
    a: "A shared ticket board, a sprint demo every two weeks on staging, and one direct channel to the engineers writing the code.",
  },
  {
    q: "Who owns the code and infrastructure?",
    a: "You do. Repositories, infrastructure and documentation are handed over. IP terms are set in the engagement agreement.",
  },
  {
    q: "How is pricing decided?",
    a: "From scope, not a rate card. After discovery you get milestones with what is included. Rates and payment terms are marked [TO CONFIRM].",
  },
];

/**
 * Client reviews: no verified testimonials supplied, so these render as
 * clearly-marked placeholder states. Nothing here is fabricated.
 */
export const testimonialSlots = [
  {
    id: "slot-1",
    context: "CRM & sales operations client",
    project: "crm-sales-suite",
    placeholder: true,
  },
  {
    id: "slot-2",
    context: "Distribution / ERP client",
    project: "erp-distribution-core",
    placeholder: true,
  },
  {
    id: "slot-3",
    context: "Product company on an ongoing retainer",
    project: "legacy-takeover-retainer",
    placeholder: true,
  },
];
