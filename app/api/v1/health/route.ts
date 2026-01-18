import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const r = await sql`select now() as now`;
  return NextResponse.json({ status: "ok", dbTime: r[0].now });
}
