import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

function authorized(request: Request, url: URL) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return false;
  const provided = request.headers.get("x-admin-token") ?? url.searchParams.get("token");
  return provided === token;
}

/** Token-gated inbox of stored inquiries. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  if (!authorized(request, url)) {
    return Response.json(
      { ok: false, error: process.env.ADMIN_TOKEN ? "Invalid token" : "ADMIN_TOKEN is not configured on the server" },
      { status: 401 },
    );
  }

  const rows = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt)).limit(200);
  return Response.json({ ok: true, count: rows.length, rows });
}

/** Update the status or an internal note on an inquiry. */
export async function PATCH(request: Request) {
  const url = new URL(request.url);
  if (!authorized(request, url)) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as
    | { id?: string; status?: string; note?: string }
    | null;

  if (!body?.id || !["new", "contacted", "qualified", "archived"].includes(body.status ?? "")) {
    return Response.json({ ok: false, error: "Provide an id and a valid status" }, { status: 400 });
  }

  const [row] = await db
    .update(inquiries)
    .set({ status: body.status!, note: body.note ?? null })
    .where(eq(inquiries.id, body.id))
    .returning();

  if (!row) return Response.json({ ok: false, error: "Not found" }, { status: 404 });
  return Response.json({ ok: true, row });
}
