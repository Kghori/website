export type WorkStatus = "live" | "active" | "internal" | "planned";

export const statusMeta: Record<WorkStatus, { label: string; tone: "teal" | "copper" | "muted" | "blue" }> = {
  live: { label: "Live in production", tone: "teal" },
  active: { label: "In active development", tone: "copper" },
  internal: { label: "Internal product, live", tone: "blue" },
  planned: { label: "Planned initiative", tone: "muted" },
};

export type WorkCategory = "CRM" | "ERP" | "Web app" | "SaaS" | "Mobile" | "Ongoing";

export type WorkItem = {
  slug: string;
  title: string;
  category: WorkCategory;
  industry: string;
  status: WorkStatus;
  preview: "crm" | "erp" | "portal" | "mobile";
  summary: string;
  requirement: string;
  role: string;
  scope: string[];
  features: string[];
  modules?: string[];
  stack: string[];
  approach: string;
  /** Verified outcomes only. null = not confirmed, rendered as [TO CONFIRM]. */
  outcome: string | null;
  link: string | null;
  relatedService: string;
  featured: boolean;
  seo: { title: string; description: string };
};

export const work: WorkItem[] = [
  {
    slug: "crm-sales-suite",
    title: "CRM suite for a multi-team sales operation",
    category: "CRM",
    industry: "B2B sales & distribution",
    status: "live",
    preview: "crm",
    summary: "A custom CRM for leads, pipeline, follow-ups, tasks and reporting — live for managers and field reps.",
    requirement:
      "Leads came from WhatsApp, a website form and manual entry. Ownership was unclear, follow-ups were missed and the pipeline was invisible.",
    role: "Requirements, database design, UI/UX, full-stack build, deployment and ongoing modules.",
    scope: [
      "Sales workflow and stage mapping",
      "Schema for accounts, leads, deals, tasks and activity",
      "Dashboards for rep, manager and admin",
      "Assignment and follow-up escalation rules",
      "Migration and clean-up of existing leads",
    ],
    features: [
      "Stage board with values and close dates",
      "Follow-up reminders and overdue escalation",
      "Activity timeline on every record",
      "Conversion reports by source and rep",
      "Bulk import, export and saved filters",
    ],
    modules: [
      "Customer Management",
      "Lead Management",
      "Sales Pipeline",
      "Follow-Up Management",
      "Task Management",
      "Activity Tracking",
      "Reports & Analytics",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Node.js", "Tailwind CSS"],
    approach:
      "Delivered in four steps: records, pipeline, follow-ups and tasks, then reporting. Each step went to staging for the sales team first.",
    outcome: null,
    link: null,
    relatedService: "crm-software-development",
    featured: true,
    seo: {
      title: "Custom CRM Development Project | Pipeline, Follow-Ups & Reporting",
      description:
        "Custom CRM build for a B2B sales team: lead management, sales pipeline, follow-up escalation, tasks and conversion reporting.",
    },
  },
  {
    slug: "erp-distribution-core",
    title: "Modular ERP for inventory, purchase and sales",
    category: "ERP",
    industry: "Distribution & trading",
    status: "live",
    preview: "erp",
    summary: "One system for stock, purchasing, orders and invoicing — live, replacing three departments' spreadsheets.",
    requirement:
      "Stock did not match the warehouse, departments kept separate files, and month-end reporting took days.",
    role: "Process audit, module design, development, data migration and training material.",
    scope: [
      "Process audit and module order",
      "Inventory ledger with immutable movements",
      "Purchase orders, receipts and payables",
      "Sales orders, invoices and credit limits",
      "Roles and approvals per department",
    ],
    features: [
      "Multi-warehouse stock with low-stock alerts",
      "Product catalogue with variants and price tiers",
      "Multi-level approvals with audit log",
      "Order tracking to dispatch",
      "Stock, margin and purchase-vs-sales reports",
    ],
    modules: [
      "Inventory Management",
      "Product Management",
      "Purchase Management",
      "Sales Management",
      "Order Management",
      "Reports & Analytics",
      "User & Role Management",
    ],
    stack: ["PostgreSQL", "Node.js", "Next.js", "TypeScript", "Docker", "PDF generation"],
    approach:
      "Rolled out module by module: inventory, then purchase, then sales. Opening balances were reconciled and signed off before each go-live.",
    outcome: null,
    link: null,
    relatedService: "erp-software-development",
    featured: true,
    seo: {
      title: "Custom ERP Development Project | Inventory, Purchase & Order Modules",
      description:
        "Modular ERP for a distribution business: inventory ledger, purchase orders, sales, order management, approvals and reporting.",
    },
  },
  {
    slug: "services-client-portal",
    title: "Client portal and job management system",
    category: "Web app",
    industry: "Professional services",
    status: "live",
    preview: "portal",
    summary: "A portal for client requests, internal job sheets, documents and progress updates — live for a services business.",
    requirement:
      "Requests arrived by email and phone, status was answered by hand, and documents were scattered across shared drives.",
    role: "Discovery, UI/UX, full-stack development, deployment and post-launch work.",
    scope: [
      "Intake forms per client workflow",
      "Job sheets with owners, stages and time logs",
      "Document repository with per-client access",
      "Automated status notifications",
      "Workload and turnaround reporting",
    ],
    features: [
      "Client and internal views of one job",
      "Stage progress with a client-visible timeline",
      "Document versioning and scoped sharing",
      "Email and WhatsApp notifications",
      "Workload and turnaround reports",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "S3-compatible storage", "Tailwind CSS"],
    approach:
      "One application with two permission levels instead of two products. New modules now arrive through the same board as bug fixes.",
    outcome: null,
    link: null,
    relatedService: "web-application-development",
    featured: false,
    seo: {
      title: "Custom Web Application | Client Portal & Job Management System",
      description:
        "Role-based client portal and job management: intake, job sheets, document permissions, status notifications and reporting.",
    },
  },
  {
    slug: "field-mobile-app",
    title: "Field app for CRM data capture",
    category: "Mobile",
    industry: "Field sales & services",
    status: "live",
    preview: "mobile",
    summary: "A mobile CRM companion for field teams: offline visit capture, photos, signatures and instant sync.",
    requirement:
      "Field reps had no reliable way to log visits, so data reached the CRM a day late or not at all.",
    role: "Mobile development, offline sync design and CRM API integration.",
    scope: [
      "Offline visit and lead capture forms",
      "Photo, signature and location capture",
      "Queued sync with conflict handling",
      "Push notifications for follow-ups",
      "Shared permissions with the CRM",
    ],
    features: [
      "Full capture offline, synced when connected",
      "Visit timeline visible to managers",
      "Push reminders for due follow-ups",
      "One codebase for Android and iOS",
    ],
    stack: ["React Native", "TypeScript", "SQLite cache", "REST APIs", "PostgreSQL"],
    approach:
      "Built on the same API and permissions as the CRM, so no business logic was duplicated between web and mobile.",
    outcome: null,
    link: null,
    relatedService: "mobile-application-development",
    featured: false,
    seo: {
      title: "Mobile Application Development | Offline Field Data Capture for CRM",
      description:
        "Cross-platform field app with offline capture, photos and signatures, queued sync and push reminders — one backend with the CRM.",
    },
  },
  {
    slug: "legacy-takeover-retainer",
    title: "Takeover and continuous development of a live product",
    category: "Ongoing",
    industry: "Existing client product",
    status: "live",
    preview: "portal",
    summary: "A live product taken over from a previous developer: audited, stabilised, documented, then developed on a ticket board.",
    requirement:
      "A product company needed its live application maintained and extended after the original developer became unavailable.",
    role: "Codebase audit, stabilisation, documentation, feature development and maintenance.",
    scope: [
      "Code and database audit with a findings report",
      "Error tracking, backups and deployment pipeline",
      "Architecture, schema and admin documentation",
      "Ticket board for bugs, features and modules",
      "Scheduled performance and dependency reviews",
    ],
    features: [
      "Prioritised backlog visible to the client",
      "Regression tests added with every fix",
      "Monthly review of performance, cost and debt",
      "New modules delivered alongside maintenance",
    ],
    stack: ["Existing stack", "Git", "CI/CD", "Error tracking", "Monitoring", "PostgreSQL"],
    approach:
      "No rewrite on day one. Stabilise first, document second, then propose structural changes with a costed plan.",
    outcome: null,
    link: null,
    relatedService: "ongoing-development-support",
    featured: true,
    seo: {
      title: "Application Maintenance & Ongoing Development | Codebase Takeover",
      description:
        "Taking over an existing application: audit, stabilisation, documentation and continuous feature development on a ticket board.",
    },
  },
];

export const workCategories: WorkCategory[] = ["CRM", "ERP", "Web app", "Mobile", "Ongoing"];

export const getWork = (slug: string) => work.find((w) => w.slug === slug);

/**
 * Every interface shown on this website is a live, code-rendered mock.
 * Real client screenshots replace them via the `preview` key mapping.
 */
export const previewDisclaimer =
  "Illustrative interface rendered in code — replace with verified client screenshots before publication.";
