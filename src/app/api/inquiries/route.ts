import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { z } from "zod";

export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z
    .string()
    .trim()
    .max(180)
    .regex(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i, "Enter a valid business email address"),
  company: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(48).optional(),
  service: z.string().trim().min(2, "Select the service you need").max(120),
  budget: z.string().trim().max(80).optional(),
  timeline: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters)")
    .max(4000, "Please keep the description under 4000 characters"),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please confirm we may contact you about this inquiry",
  }),
  source: z.string().trim().max(200).optional(),
  context: z.string().trim().max(200).optional(),
  /** Honeypot — any value here means an automated submission. */
  website: z.string().max(500).optional(),
});

/** Very small in-memory throttle; replace with a shared store in multi-instance deployments. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 4;

function throttled(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";

  if (throttled(ip)) {
    return Response.json(
      { ok: false, error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        errors: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }

  // Honeypot filled → silently accept to avoid signalling the trap.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return Response.json({ ok: true, id: "discarded" }, { status: 200 });
  }

  const d = parsed.data;

  try {
    const [row] = await db
      .insert(inquiries)
      .values({
        name: d.name,
        email: d.email,
        company: d.company || null,
        phone: d.phone || null,
        service: d.service,
        budget: d.budget || null,
        timeline: d.timeline || null,
        message: d.message,
        consent: d.consent,
        source: d.source || null,
        context: d.context || null,
        status: "new",
      })
      .returning({ id: inquiries.id, createdAt: inquiries.createdAt });

    return Response.json({ ok: true, id: row.id, receivedAt: row.createdAt }, { status: 201 });
  } catch (error) {
    console.error("inquiry_insert_failed", error);
    return Response.json(
      {
        ok: false,
        error: "We could not store your inquiry right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
