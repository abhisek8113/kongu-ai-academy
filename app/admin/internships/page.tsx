import { requireAdminPage, ago } from "@/lib/admin";
import { updateApplication } from "@/app/actions";

const ST = ["Applied", "Under Review", "Shortlisted", "Accepted", "Rejected"];

export default async function AdminInternships({ searchParams }: { searchParams: { status?: string; domain?: string } }) {
  const { supabase } = await requireAdminPage("/admin/internships");
  let q = supabase.from("internship_applications").select("*").order("created_at", { ascending: false }).limit(1000);
  if (searchParams.status) q = q.eq("status", searchParams.status);
  if (searchParams.domain) q = q.eq("domain", searchParams.domain);
  const { data: apps, error } = await q;
  const { data: all } = await supabase.from("internship_applications").select("status, domain");
  const by = new Map(ST.map((s) => [s, 0]));
  const dom = new Map<string, number>();
  (all ?? []).forEach((a: any) => { by.set(a.status, (by.get(a.status) ?? 0) + 1); dom.set(a.domain, (dom.get(a.domain) ?? 0) + 1); });
  const paths = (apps ?? []).map((a: any) => a.resume_path).filter(Boolean);
  const signed = new Map<string, string>();
  if (paths.length) {
    const { data } = await supabase.storage.from("resumes").createSignedUrls(paths, 3600);
    (data ?? []).forEach((d: any) => d.signedUrl && signed.set(d.path, d.signedUrl));
  }
  if (error) return <div><h1 className="text-[32px] font-semibold">Internship applications</h1><p className="mt-4 text-mute">Run <code>supabase/007_company.sql</code> in the Supabase SQL editor to enable internship applications.</p></div>;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-[32px] font-semibold leading-tight">Internship applications</h1>
        <a href={`/admin/internships/export${searchParams.status ? `?status=${encodeURIComponent(searchParams.status)}` : ""}`} className="btn-ghost min-h-[40px] text-sm">Export CSV (Excel)</a>
      </div>
      <div className="mt-6 grid grid-cols-2 border-l border-t border-rule sm:grid-cols-6">
        <a href="/admin/internships" className="border-b border-r border-rule p-3 hover:bg-white/5"><div className="text-sm text-mute">Total</div><div className="text-2xl font-semibold">{all?.length ?? 0}</div></a>
        {ST.map((s) => <a key={s} href={`?status=${encodeURIComponent(s)}`} className={`border-b border-r border-rule p-3 hover:bg-white/5 ${searchParams.status === s ? "bg-white/5" : ""}`}><div className="text-sm text-mute">{s}</div><div className="text-2xl font-semibold">{by.get(s)}</div></a>)}
      </div>
      {dom.size > 0 && <p className="mt-4 flex flex-wrap gap-2 text-sm">{[...dom].sort((a, b) => b[1] - a[1]).map(([d, n]) => <a key={d} href={`?domain=${encodeURIComponent(d)}`} className="pill hover:text-ink">{d} · {n}</a>)}</p>}
      <div className="mt-6 overflow-x-auto">
        <table className="tbl">
          <thead><tr><th>ID / when</th><th>Applicant</th><th>College</th><th>Domain</th><th>Resume</th><th>Status</th></tr></thead>
          <tbody>
            {(apps ?? []).map((a: any) => (
              <tr key={a.id}>
                <td className="whitespace-nowrap"><span className="font-mono text-xs text-gold">{a.app_code}</span><div className="text-xs text-mute">{ago(a.created_at)}</div></td>
                <td>{a.name}<div className="text-xs"><a className="underline" href={`mailto:${a.email}`}>{a.email}</a></div><div className="text-xs"><a className="underline" href={`https://wa.me/91${String(a.phone).replace(/\D/g, "").slice(-10)}`}>{a.phone}</a></div>{a.notes && <div className="mt-1 max-w-xs text-xs text-mute">{a.notes}</div>}</td>
                <td>{a.college}<div className="text-xs text-mute">{[a.degree, a.department, a.current_year].filter(Boolean).join(" · ")}</div></td>
                <td>{a.domain}<div className="text-xs text-mute">{[a.mode, a.duration].filter(Boolean).join(" · ")}</div></td>
                <td>{a.resume_path && signed.get(a.resume_path) ? <a href={signed.get(a.resume_path)} target="_blank" rel="noopener" className="text-cyan underline">PDF</a> : "—"}</td>
                <td>
                  <form action={updateApplication} className="grid gap-1">
                    <input type="hidden" name="id" value={a.id} /><input type="hidden" name="code" value={a.app_code} />
                    <select name="status" defaultValue={a.status} className="input min-h-[36px] py-1 text-sm">{ST.map((s) => <option key={s}>{s}</option>)}</select>
                    <input name="admin_note" defaultValue={a.admin_note ?? ""} placeholder="Note" className="input min-h-[36px] py-1 text-sm" />
                    <button className="btn-ghost min-h-[34px] text-xs">Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!apps?.length && <p className="mt-6 text-mute">No applications yet.</p>}
      </div>
    </div>
  );
}
