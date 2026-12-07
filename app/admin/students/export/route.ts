import { NextResponse } from "next/server";
import { getUserAndProfile } from "@/lib/supabase/server";
import { can } from "@/lib/roles";

export const dynamic = "force-dynamic";
const cell = (v: unknown) => { const s = v == null ? "" : String(v); return /[",\n]/.test(s) || /^[=+\-@]/.test(s) ? `"${s.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"` : s; };

export async function GET() {
  const { supabase, profile } = await getUserAndProfile();
  if (profile?.role !== "admin" || !can(profile?.staff_role, "students")) return new NextResponse("Forbidden", { status: 403 });
  const [{ data: people, error }, { data: prog }, { data: subs }] = await Promise.all([
    supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    supabase.from("lab_progress").select("user_id"),
    supabase.from("task_submissions").select("user_id, status"),
  ]);
  if (error) return new NextResponse(error.message, { status: 500 });
  const count = (rows: any[] | null, id: string, pred: (r: any) => boolean = () => true) => (rows ?? []).filter((r) => r.user_id === id && pred(r)).length;
  const COLS = ["full_name", "email", "phone", "institution", "role", "status", "created_at", "labs_completed", "submissions", "submissions_passed"];
  const rows = (people ?? []).map((p: any) => ({ ...p, labs_completed: count(prog, p.id), submissions: count(subs, p.id), submissions_passed: count(subs, p.id, (r) => ["passed", "approved"].includes(r.status)) }));
  const csv = "﻿" + [COLS.join(","), ...rows.map((r: any) => COLS.map((c) => cell(r[c])).join(","))].join("\r\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="students-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
}
