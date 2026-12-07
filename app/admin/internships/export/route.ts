import { NextResponse, type NextRequest } from "next/server";
import { getUserAndProfile } from "@/lib/supabase/server";
import { can } from "@/lib/roles";

export const dynamic = "force-dynamic";
const COLS = ["app_code", "created_at", "status", "name", "email", "phone", "college", "department", "degree", "current_year", "domain", "mode", "duration", "notes", "admin_note"];
const cell = (v: unknown) => { const s = v == null ? "" : String(v); return /[",\n]/.test(s) || /^[=+\-@]/.test(s) ? `"${s.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"` : s; };

export async function GET(req: NextRequest) {
  const { supabase, profile } = await getUserAndProfile();
  if (profile?.role !== "admin" || !can(profile?.staff_role, "internships")) return new NextResponse("Forbidden", { status: 403 });
  let q = supabase.from("internship_applications").select(COLS.join(",")).order("created_at", { ascending: false });
  const st = req.nextUrl.searchParams.get("status");
  if (st) q = q.eq("status", st);
  const { data, error } = await q;
  if (error) return new NextResponse(error.message, { status: 500 });
  const csv = "﻿" + [COLS.join(","), ...(data ?? []).map((r: any) => COLS.map((c) => cell(r[c])).join(","))].join("\r\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="internship-applications-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
}
