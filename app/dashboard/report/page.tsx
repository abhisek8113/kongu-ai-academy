import { redirect } from "next/navigation";
import { getUserAndProfile } from "@/lib/supabase/server";
import { labTitle } from "@/lib/admin";
import PrintButton from "@/components/PrintButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "My progress report", robots: { index: false } };

const d = (x?: string | null) => (x ? new Date(x).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default async function Report() {
  const { supabase, user, profile } = await getUserAndProfile();
  if (!user) redirect("/login?next=/dashboard/report");
  const [{ data: prog }, { data: subs }, { data: certs }] = await Promise.all([
    supabase.from("lab_progress").select("lab_id, completed_at").eq("user_id", user.id).order("completed_at", { ascending: false }),
    supabase.from("task_submissions").select("lab_id, task_id, status, created_at, feedback").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase.from("certificates").select("id, programme, issued_on").eq("user_id", user.id),
  ]);
  const passed = (subs ?? []).filter((s: any) => ["passed", "approved"].includes(s.status)).length;
  const total = subs?.length ?? 0;
  return (
    <div className="wrap max-w-4xl py-8 print:max-w-none print:p-0">
      <style>{`@page{size:A4;margin:14mm} @media print{header,footer,nav{display:none!important} body{background:#fff!important;color:#0f172a!important} .card{border-color:#e5e7eb!important;background:#fff!important}}`}</style>
      <div className="mb-6 flex justify-end print:hidden"><PrintButton label="Download report (PDF)" /></div>
      <div className="rounded-2xl bg-white p-8 text-[#0f172a] print:p-0">
        <div className="flex items-start justify-between border-b-4 border-[#1d4ed8] pb-4">
          <div><p className="text-xl font-bold tracking-widest text-[#1d4ed8]">KONGU A2 TECHNOLOGIES</p><p className="text-sm text-[#64748b]">Student progress report</p></div>
          <p className="text-right text-sm text-[#64748b]">Generated {d(new Date().toISOString())}</p>
        </div>
        <div className="mt-5 grid gap-1 text-sm sm:grid-cols-2">
          <p><b>Student:</b> {profile?.full_name || user.email}</p><p><b>Email:</b> {user.email}</p>
          <p><b>Institution:</b> {profile?.institution || "—"}</p><p><b>Member since:</b> {d(profile?.created_at)}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[["Labs completed", prog?.length ?? 0], ["Submissions", total], ["Passed", passed], ["Accuracy", total ? `${Math.round((passed / total) * 100)}%` : "—"]].map(([k, v]) => (
            <div key={k as string} className="rounded-xl border border-[#e5e7eb] p-4 text-center"><p className="text-2xl font-bold text-[#1d4ed8]">{v}</p><p className="text-xs text-[#64748b]">{k}</p></div>
          ))}
        </div>
        <h2 className="mt-8 text-lg font-semibold">Completed laboratories</h2>
        <table className="mt-2 w-full border-collapse text-sm"><thead><tr className="bg-[#f1f5f9]"><th className="border p-2 text-left">Laboratory</th><th className="border p-2 text-left">Completed</th></tr></thead>
          <tbody>{(prog ?? []).map((p: any) => <tr key={p.lab_id}><td className="border p-2">{labTitle(p.lab_id)}</td><td className="border p-2">{d(p.completed_at)}</td></tr>)}{!prog?.length && <tr><td colSpan={2} className="border p-2 text-[#64748b]">No labs completed yet.</td></tr>}</tbody></table>
        <h2 className="mt-8 text-lg font-semibold">Assessment results</h2>
        <table className="mt-2 w-full border-collapse text-sm"><thead><tr className="bg-[#f1f5f9]"><th className="border p-2 text-left">Lab · Task</th><th className="border p-2 text-left">Result</th><th className="border p-2 text-left">Date</th><th className="border p-2 text-left">Feedback</th></tr></thead>
          <tbody>{(subs ?? []).map((s: any, i: number) => <tr key={i}><td className="border p-2">{labTitle(s.lab_id)} · {s.task_id}</td><td className="border p-2 capitalize">{String(s.status).replace("_", " ")}</td><td className="border p-2">{d(s.created_at)}</td><td className="border p-2">{s.feedback || ""}</td></tr>)}{!subs?.length && <tr><td colSpan={4} className="border p-2 text-[#64748b]">No submissions yet.</td></tr>}</tbody></table>
        {!!certs?.length && (<><h2 className="mt-8 text-lg font-semibold">Certificates</h2>
          <ul className="mt-2 text-sm">{certs.map((c: any) => <li key={c.id}>{c.programme} — <span className="font-mono">{c.id}</span> ({d(c.issued_on)})</li>)}</ul></>)}
        <p className="mt-10 text-xs text-[#94a3b8]">Verify certificates at kongua2technologies.com/verify · Kongu A2 Technologies, Coimbatore</p>
      </div>
    </div>
  );
}
