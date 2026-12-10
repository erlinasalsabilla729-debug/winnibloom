import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await query("SELECT 1");
    return Response.json({ status: "ok", database: "connected" });
  } catch (e) {
    return Response.json({ status: "error", database: "unreachable" }, { status: 500 });
  }
}
