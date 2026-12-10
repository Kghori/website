# Northstack — IT & Software Development Company Website

A complete Next.js (App Router) website for a custom software, CRM and ERP development company — built around scroll-driven storytelling, honest project status labelling and real lead capture into
PostgreSQL.

> **Publishing mode — Option A.** All five documented engagements are published as **live in production**, with
> each entry still identified as a client product or an internal product. Status values live in `src/data/work.ts`;
> flip them back if a project should return to an in-development or planned label.
>
> **Working brand.** `Northstack` is a placeholder identity. Every business detail is read from
> `src/lib/company.ts` — change it once and it propagates through the header, footer, metadata, structured data,
> legal pages and CTAs. Nothing on the public pages is invented: where a real detail was not supplied the site
> says so, and `/site-status` lists every outstanding item.

---

## 1. Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 with CSS-variable design tokens (`src/app/globals.css`) |
| Data | PostgreSQL + Drizzle ORM (`src/db`) |
| Motion | Framer Motion + CSS keyframes, full `prefers-reduced-motion` support |
| Theme | `next-themes` — dark (default) and light, both fully designed |
| Validation | Zod on the server, mirrored client-side validation |

---

## 2. Setup

```bash
npm install
cp .env.example .env        # then fill in the values below
npx drizzle-kit push        # creates the `inquiries` table
npm run build && npm start  # or: npm run dev
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string. Used by Drizzle for inquiry storage. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Absolute origin used for canonical URLs, Open Graph, sitemap and robots. Falls back to `http://localhost:3000`. |
| `ADMIN_TOKEN` | For the lead inbox | Shared secret for `/admin/leads` and `GET/PATCH /api/leads`. Without it the inbox stays locked (it never exposes data). |

Optional (not yet wired): SMTP / email-service credentials if you want inquiry notifications sent in addition to
being stored. The handler to extend is `src/app/api/inquiries/route.ts`.

---

## 3. Route map

**Public**
- `/` — hero, capabilities, CRM & ERP showcase, ongoing development, work, process, reviews, FAQ, CTA
- `/services` and `/services/[slug]` — 8 service pages (custom software, web apps, CRM, ERP, mobile,
  SaaS engineering, ongoing development, UI/UX)
- `/work` and `/work/[slug]` — 5 documented engagements with category + status filters
- `/ongoing-development` — retainers, ticket lifecycle, maintenance cadence, extend-vs-rebuild
- `/process` — eight delivery stages plus a stage reference table
- `/about`, `/contact`
- `/legal/terms`, `/legal/privacy`, `/legal/engagement`
- `/sitemap.xml`, `/robots.txt`, custom `404`

**Internal (noindexed, disallowed in robots.txt)**
- `/site-status` — checklist of every missing business detail, asset and legal term
- `/admin/leads` — token-gated inbox of stored inquiries, with status updates

**API**
- `POST /api/inquiries` — validated, rate-limited, honeypot-protected lead capture → PostgreSQL
- `GET /api/leads`, `PATCH /api/leads` — token-gated read/update
- `GET /api/health` — platform healthcheck

---

## 4. Where content lives

| File | What it controls |
| --- | --- |
| `src/lib/company.ts` | Name, legal entity, email, phone, WhatsApp, address, socials, working model. Each field carries a `confirmed` flag. |
| `src/data/services.ts` | The 8 services: summary, problems, capabilities, CRM/ERP modules, stack, status, CTA and per-page SEO. |
| `src/data/work.ts` | The 9 engagements: requirement, role, scope, features, modules, stack, approach, `outcome` (null = `[TO CONFIRM]`), `link`, status, SEO. |
| `src/data/site.ts` | Navigation, homepage scroll-rail sections, technologies, differentiators, process stages, ongoing capabilities, engagement models, FAQs, testimonial slots. |
| `src/lib/seo.ts` | Metadata builder + Organization / WebSite / Service / BreadcrumbList / FAQPage / SoftwareApplication schema generators. |
| `src/components/ui/Dashboards.tsx` | The four code-rendered product interfaces (CRM, ERP, portal, mobile). |

### Replacing the illustrative interfaces with real screenshots

Each `WorkItem` has a `preview` key that maps to a component in `Dashboards.tsx`. To use a real screenshot instead,
put the image in `public/work/<slug>/…` and swap `<PreviewByKey name={item.preview} />` in
`src/app/work/[slug]/page.tsx` for a `next/image` element. Every mock already carries the on-screen note
*"Illustrative interface rendered in code — swap in verified client screenshots before publication."*

### Adding a verified client review

Replace the placeholder slots in `src/data/site.ts → testimonialSlots` with real entries (name, company, photo path,
quote, related project). The slider on the homepage renders them automatically and drops the placeholder state.

---

## 5. Design & motion system

**Identity** — graphite/bone surfaces, copper accent, teal for data states, `Bricolage Grotesque` display +
`Instrument Sans` body + `JetBrains Mono` for technical labels. No purple gradients, no glassmorphism walls, no
stock technology photography.

**Signature motion**
1. Scramble-decode eyebrow and line-mask headline reveal in the hero.
2. A rotating "continuous development loop" — drawn SVG ring, pulsing milestone nodes, drifting release cards.
3. Sticky two-column capabilities: the left index tracks the active service, its icon re-draws, and each panel
   lifts into focus as it reaches the reading line.
4. Pinned/stacked CRM → ERP → foundation cards.
5. Scroll-linked timeline that draws itself down the ongoing-development milestones.
6. Horizontal process rail with its own scroll-progress line.
7. Interactive work list where hovering a project swaps the sticky interface panel.
8. Animated icon strokes (`.icon-draw` + `.is-active`), marquee technology ticker, grain overlay, page progress bar.

**Second motion layer** (`src/components/ui/motion-extras.tsx`, additive to `motion.tsx`)

| Primitive | Purpose | Where used |
| --- | --- | --- |
| `Emphasis` | Scroll-linked reading highlight — a copper marker sweeps in behind each word in sequence. Text is never dimmed, so contrast stays at 100% in both themes. | Hero lead |
| `Parallax` | Depth on decorative layers (transform only). Auto-disabled under 1024px and under reduced-motion. | Hero glow |
| `ZoomFrame` | Scroll-linked interface zoom + clip, settling to scale 1 at the reading line so UI text stays crisp. | CRM preview, ERP preview, work showcase, every case-study and service preview |
| `FocusOnView` | Viewport-centre focus: adds `is-focused` while an element owns the middle of the screen and removes it on exit, so focus moves from section to section instead of everything staying lit. | Process stages, ongoing-development milestones, capability panels |
| `.focus-surface`, `.node-dot`, `.focus-icon`, `.icon-hover` | Colour/shadow-only focus states and hover micro-interactions (Tailwind transforms on the same elements are left untouched). | Global CSS layer |

Focus states never hide or dim content: they add border accent, a soft copper shadow, a filled timeline node and a 3px icon lift.

**Reduced motion** — a single global `@media (prefers-reduced-motion: reduce)` block disables transforms, marquees,
Ken Burns, caret blink, stroke drawing and clip-path curtains; Framer Motion components also read
`useReducedMotion()` and render final states immediately.

**Mobile** — the sticky rails collapse to stacked content, the process rail becomes a touch-scrollable track, the
section rail is desktop-only, and animated dashboards keep their layout while dropping the side panels.

---

## 6. SEO

- Unique `title` + `description` + `keywords` per route via `buildMetadata()` (title template appends the brand).
- Canonical URLs, Open Graph and Twitter cards on every page.
- JSON-LD: `Organization`, `WebSite` (layout), `Service` (service pages), `SoftwareApplication` (case studies),
  `BreadcrumbList` (all inner pages), `FAQPage` (homepage).
- Semantic heading hierarchy — one `h1` per page, `h2`/`h3` for sections.
- Descriptive slugs, internal linking between services ↔ projects ↔ contact (contextual CTAs prefill
  `?service=…`).
- Generated `sitemap.xml` and `robots.txt`; `/admin` and `/site-status` are excluded and noindexed.
- Structured data deliberately omits `address`, `telephone`, `foundingDate`, `aggregateRating` and outcome metrics
  until those facts are confirmed — no fabricated schema.

---

## 7. Lead generation path

Every contextual CTA (`Talk about a CRM build`, `Hand over an existing product`, `Scope a web application`) links to
`/contact?service=…`, which pre-selects the service in the form and records it as the inquiry `context`/`source`.
Submissions are validated twice (client + Zod), rate-limited per IP, honeypot-checked, stored in PostgreSQL and
answered with a real reference id. Failures surface a genuine error state — the UI never reports success for a
submission that did not happen.

---

## 8. Missing business details (must be supplied)

Full interactive checklist: **`/site-status`**.

**Identity & contact** — registered legal entity and number, founding year, office city/country, business email,
phone, WhatsApp, social profiles, logo artwork.

**Proof & assets** — approved client names, verified outcome metrics, live product URLs, real product screenshots,
client testimonials with photographs, team profiles, Open Graph share image.

**Legal & commercial** — retention period and privacy contact, hosting/data-processing terms, limitation of
liability, governing law and jurisdiction, pricing model and payment terms, change-request pricing, IP assignment
timing, warranty period and exclusions, retainer hour blocks and rollover, SLAs, NDA template, termination terms.

All of the above appear as `[TO CONFIRM]` on the relevant pages rather than being invented.

---

## 9. Verification performed

- `npx next typegen` — route types generated.
- `tsc --noEmit` — clean, strict mode.
- `npm run build` — 35 routes prerendered (static + SSG), no type or lint errors.
- `npx drizzle-kit push` — `inquiries` table created and verified in PostgreSQL.
- `GET /api/health` — database connectivity check.
- Manual review targets: every route, mobile menu, theme toggle, work filters, testimonial slider, FAQ accordion,
  scroll-rail highlighting, form validation/loading/error/success states, keyboard focus states, reduced-motion mode.
