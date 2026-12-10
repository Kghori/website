export type IconKey =
  | "core"
  | "web"
  | "crm"
  | "erp"
  | "mobile"
  | "agent"
  | "saas"
  | "support"
  | "design"
  | "data"
  | "shield"
  | "clock";

export type ServiceStatus = "offered" | "active" | "internal";

export type Service = {
  slug: string;
  name: string;
  icon: IconKey;
  summary: string;
  /** Business problems this service addresses */
  problems: string[];
  /** What we actually build */
  capabilities: { title: string; body: string; icon: IconKey }[];
  /** Module list, used by CRM / ERP */
  modules?: { name: string; body: string }[];
  stack: string[];
  status: ServiceStatus;
  statusLabel: string;
  relatedWork: string[];
  cta: { label: string; subject: string };
  seo: { title: string; description: string; keywords: string[] };
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    icon: "core",
    summary: "Software built around how your business works, from a written spec to a system you can keep extending.",
    problems: [
      "Off-the-shelf tools force workarounds.",
      "Data is scattered across spreadsheets and apps.",
      "Teams hand work over manually.",
      "Your old internal tool is too risky to change.",
    ],
    capabilities: [
      { title: "Requirements to spec", body: "Workflows, roles and edge cases written down before code.", icon: "core" },
      { title: "System architecture", body: "Data model, APIs and permissions designed for years of use.", icon: "data" },
      { title: "Incremental delivery", body: "Working modules on staging every sprint.", icon: "clock" },
      { title: "Handover and docs", body: "Schema, API reference, deployment steps and training.", icon: "shield" },
    ],
    stack: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Drizzle ORM", "Docker", "REST APIs"],
    status: "offered",
    statusLabel: "Core service",
    relatedWork: ["crm-sales-suite", "erp-distribution-core", "services-client-portal"],
    cta: { label: "Discuss a custom build", subject: "Custom software development" },
    seo: {
      title: "Custom Software Development Company | Business Software Built From Requirements",
      description:
        "Custom software development for startups, SMEs and product companies — requirements, architecture, build, testing and long-term support from one team.",
      keywords: [
        "custom software development",
        "software development company",
        "business software development",
        "custom application development",
      ],
    },
  },
  {
    slug: "web-application-development",
    name: "Web Application Development",
    icon: "web",
    summary: "Role-based web apps, internal tools and client portals — secure, fast and easy to extend.",
    problems: [
      "You need a login-based tool, not a website.",
      "Teams need different views of the same data.",
      "Current tools are slow on mobile.",
      "Reports mean exporting spreadsheets.",
    ],
    capabilities: [
      { title: "Dashboards and admin panels", body: "Filters, bulk actions, saved views, exports and audit trails.", icon: "web" },
      { title: "Roles and permissions", body: "Record-level access and approvals that match your org chart.", icon: "shield" },
      { title: "Integrations", body: "Payments, email, WhatsApp, accounting and third-party APIs.", icon: "data" },
      { title: "Performance work", body: "Query tuning and caching for apps that have slowed down.", icon: "clock" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Node.js", "Redis"],
    status: "offered",
    statusLabel: "Core service",
    relatedWork: ["services-client-portal", "crm-sales-suite"],
    cta: { label: "Scope a web application", subject: "Web application development" },
    seo: {
      title: "Web Application Development | Custom Web Apps, Portals & Admin Panels",
      description:
        "Web application development: role-based dashboards, internal tools and client portals with secure login, integrations and reporting.",
      keywords: [
        "web application development",
        "custom web development",
        "admin panel development",
        "client portal development",
      ],
    },
  },
  {
    slug: "crm-software-development",
    name: "CRM Software Development",
    icon: "crm",
    summary: "A CRM built around your sales process: leads, pipeline, follow-ups, tasks and reports your managers trust.",
    problems: [
      "Leads get lost between WhatsApp, email and notebooks.",
      "No one knows which deals are moving.",
      "Follow-ups depend on memory.",
      "You pay per seat for features you never use.",
    ],
    modules: [
      { name: "Customer Management", body: "Accounts, contacts, notes and full history." },
      { name: "Lead Management", body: "Capture, de-duplicate and assign leads." },
      { name: "Sales Pipeline", body: "Stage board with values, owners and close dates." },
      { name: "Follow-Up Management", body: "Reminders, snooze and overdue escalation." },
      { name: "Task Management", body: "Tasks tied to leads, deals and customers." },
      { name: "Activity Tracking", body: "Calls, meetings, emails and notes on one timeline." },
      { name: "Reports & Analytics", body: "Conversion by source and rep, and revenue." },
    ],
    capabilities: [
      { title: "Process mapping first", body: "We model your real stages, qualifiers and hand-offs.", icon: "crm" },
      { title: "Automation rules", body: "Assignment, reminders and escalations set per team.", icon: "agent" },
      { title: "Spreadsheet migration", body: "Your data cleaned, de-duplicated and imported safely.", icon: "data" },
      { title: "Built to extend", body: "New fields and modules added as your process changes.", icon: "support" },
    ],
    stack: ["Next.js", "PostgreSQL", "Node.js", "TypeScript", "WhatsApp API", "Email API", "Charts"],
    status: "active",
    statusLabel: "Live in production",
    relatedWork: ["crm-sales-suite", "field-mobile-app"],
    cta: { label: "Talk about a CRM build", subject: "CRM software development" },
    seo: {
      title: "Custom CRM Development | CRM Software Development Company",
      description:
        "Custom CRM development: lead management, sales pipeline, follow-ups, tasks, activity tracking and reporting built around your sales process.",
      keywords: [
        "CRM software development",
        "custom CRM development",
        "CRM application development",
        "lead management software",
      ],
    },
  },
  {
    slug: "erp-software-development",
    name: "ERP Software Development",
    icon: "erp",
    summary: "A modular ERP for inventory, purchasing, sales and orders — one database, clear permissions, reliable reports.",
    problems: [
      "Stock counts do not match the warehouse.",
      "Purchase, sales and accounts keep separate files.",
      "Month-end reporting takes days.",
      "A packaged ERP is mostly features you never open.",
    ],
    modules: [
      { name: "Inventory Management", body: "Warehouses, batches, movements and low-stock alerts." },
      { name: "Product Management", body: "Variants, units, price tiers and codes." },
      { name: "Purchase Management", body: "Vendors, purchase orders, receipts and payables." },
      { name: "Sales Management", body: "Quotations, orders, invoices and credit limits." },
      { name: "Order Management", body: "Confirmation to dispatch, with status history." },
      { name: "Reports & Analytics", body: "Stock, margins and vendor performance." },
      { name: "User & Role Management", body: "Permissions, approvals and audit logs." },
    ],
    capabilities: [
      { title: "Module-by-module rollout", body: "Start with inventory; add purchase and sales later.", icon: "erp" },
      { title: "Approvals and audit", body: "Multi-level approvals and a change log on records.", icon: "shield" },
      { title: "Data consolidation", body: "Opening balances imported and reconciled before go-live.", icon: "data" },
      { title: "Accounting integration", body: "Connects to your accounting package or exports for your accountant.", icon: "web" },
    ],
    stack: ["PostgreSQL", "Node.js", "Next.js", "TypeScript", "Docker", "CSV/Excel import", "PDF invoicing"],
    status: "active",
    statusLabel: "Live in production",
    relatedWork: ["erp-distribution-core"],
    cta: { label: "Talk about an ERP build", subject: "ERP software development" },
    seo: {
      title: "Custom ERP Development | ERP Software Development Company",
      description:
        "Custom ERP development with inventory, product, purchase, sales and order modules, role-based approvals and operational reporting.",
      keywords: [
        "ERP software development",
        "custom ERP development",
        "ERP application development",
        "inventory management software",
      ],
    },
  },
  {
    slug: "mobile-application-development",
    name: "Mobile Application Development",
    icon: "mobile",
    summary: "Cross-platform apps for field teams and customers, working offline and sharing data with your existing systems.",
    problems: [
      "Field data arrives late, from memory.",
      "Your web system is unusable offline.",
      "Customers expect an app.",
      "Two native codebases double every change.",
    ],
    capabilities: [
      { title: "Cross-platform builds", body: "One codebase for Android and iOS.", icon: "mobile" },
      { title: "Offline-first capture", body: "Forms, photos and signatures saved offline and synced later.", icon: "data" },
      { title: "Shared backend with web", body: "The same APIs and permissions as your CRM or ERP.", icon: "web" },
      { title: "Store release management", body: "Signing, store listings and staged rollouts handled.", icon: "shield" },
    ],
    stack: ["React Native", "Flutter", "TypeScript", "REST APIs", "Push notifications", "SQLite cache"],
    status: "offered",
    statusLabel: "Core service",
    relatedWork: ["field-mobile-app"],
    cta: { label: "Scope a mobile app", subject: "Mobile application development" },
    seo: {
      title: "Mobile Application Development | Android & iOS Apps for Business Systems",
      description:
        "Mobile app development with offline capture, push notifications and a shared backend with your CRM, ERP or web platform.",
      keywords: ["mobile application development", "cross-platform app development", "business app development"],
    },
  },
  {
    slug: "saas-product-engineering",
    name: "SaaS & Product Engineering",
    icon: "saas",
    summary: "Long-term engineering for product companies: multi-tenant architecture, billing, releases and a team that learns your codebase.",
    problems: [
      "Only the founder understands the codebase.",
      "Every release risks breaking a customer.",
      "Onboarding and billing are handled by hand.",
      "The roadmap is a list, not a schedule.",
    ],
    capabilities: [
      { title: "Multi-tenant architecture", body: "Tenant isolation, plan limits and feature flags.", icon: "saas" },
      { title: "Onboarding and billing", body: "Signup, plans, payments, invoices and upgrades.", icon: "web" },
      { title: "Release discipline", body: "Staging, migrations, rollbacks and monitoring.", icon: "shield" },
      { title: "Embedded product team", body: "The same engineers across quarters, not a new team each time.", icon: "support" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Billing integration", "Docker", "CI/CD", "Monitoring"],
    status: "offered",
    statusLabel: "Core service",
    relatedWork: ["services-client-portal"],
    cta: { label: "Talk product engineering", subject: "SaaS product engineering" },
    seo: {
      title: "SaaS Product Development & Product Engineering Services",
      description:
        "SaaS and software product engineering: multi-tenant architecture, billing, onboarding, release discipline and an embedded team.",
      keywords: ["SaaS product development", "software product development", "product engineering services"],
    },
  },
  {
    slug: "ongoing-development-support",
    name: "Ongoing Development & Maintenance",
    icon: "support",
    summary: "Continuous development for software already in production: tickets, new features, fixes, performance and new modules.",
    problems: [
      "The original developer has moved on.",
      "Small changes take weeks.",
      "Bugs are fixed by restarting the server.",
      "The product must change, but there is no plan.",
    ],
    capabilities: [
      { title: "Shared ticket board", body: "One prioritised backlog with status you can see.", icon: "support" },
      { title: "Features and new modules", body: "Planned enhancements built on the existing architecture.", icon: "core" },
      { title: "Bug fixing", body: "Reproduced, fixed and covered by a regression test.", icon: "shield" },
      { title: "Performance and cost", body: "Slow queries and infrastructure spend reviewed on schedule.", icon: "clock" },
      { title: "Codebase takeover", body: "Audit, findings report, then a plan to stabilise.", icon: "data" },
    ],
    stack: ["Existing stack", "Git", "CI/CD", "Monitoring", "Error tracking", "PostgreSQL", "Node.js"],
    status: "offered",
    statusLabel: "Core service",
    relatedWork: ["services-client-portal"],
    cta: { label: "Hand over an existing product", subject: "Ongoing development and maintenance" },
    seo: {
      title: "Ongoing Software Development, Maintenance & Support | Long-Term Partner",
      description:
        "Application maintenance and ongoing software development: ticket management, new features, bug fixing, performance work and continuous updates.",
      keywords: [
        "software maintenance services",
        "application maintenance and support",
        "ongoing software development",
        "software enhancement services",
        "long-term software development partner",
        "dedicated development team",
      ],
    },
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    icon: "design",
    summary: "Design for business software: clear flows, every screen state, and a design system your developers can build.",
    problems: [
      "Users need training for simple tasks.",
      "The product looks unfinished.",
      "Designs skip errors and empty states.",
      "Every new screen is designed from scratch.",
    ],
    capabilities: [
      { title: "Flow and information design", body: "Screens and fields decided from how the work is done.", icon: "design" },
      { title: "Every state designed", body: "Loading, empty, error and permission states included.", icon: "web" },
      { title: "Design system", body: "Tokens and components handed over as a working library.", icon: "core" },
      { title: "Design inside the build", body: "Designers review the built screens before release.", icon: "support" },
    ],
    stack: ["Figma", "Design tokens", "Tailwind CSS", "Prototyping", "Accessibility (WCAG AA)"],
    status: "offered",
    statusLabel: "Core service",
    relatedWork: ["services-client-portal", "crm-sales-suite"],
    cta: { label: "Request a design review", subject: "UI/UX design" },
    seo: {
      title: "UI/UX Design for Business Software, CRM & ERP Interfaces",
      description:
        "UI/UX design for complex software: task flows, every interface state, accessible design systems and review inside the build.",
      keywords: ["UI UX design", "dashboard design", "SaaS design", "design system"],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
