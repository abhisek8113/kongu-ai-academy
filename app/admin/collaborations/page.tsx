import { requireAdminPage } from "@/lib/admin";
import { saveCollaboration, deleteCollaboration } from "@/app/actions";

function Fields({ c }: { c?: any }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {c && <input type="hidden" name="id" value={c.id} />}
      <label className="label">Institution *<input name="institution" required defaultValue={c?.institution} className="input" /></label>
      <label className="label">City<input name="city" defaultValue={c?.city ?? ""} className="input" /></label>
      <label className="label">Title *<input name="title" required defaultValue={c?.title} className="input" placeholder="e.g. 2-day Generative AI workshop" /></label>
      <label className="label">Date<input name="held_on" type="date" defaultValue={c?.held_on ?? ""} className="input [color-scheme:dark]" /></label>
      <label className="label sm:col-span-2">Details<textarea name="detail" rows={3} defaultValue={c?.detail ?? ""} className="input" /></label>
      <label className="label">Photo URL<input name="photo_url" type="url" defaultValue={c?.photo_url ?? ""} className="input" placeholder="https://… (Supabase Storage, Google Photos, etc.)" /></label>
      <label className="label">Video URL<input name="video_url" type="url" defaultValue={c?.video_url ?? ""} className="input" placeholder="YouTube / Drive link" /></label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={c ? c.published : true} /> Published on the website</label>
    </div>
  );
}

export default async function AdminCollaborations() {
  const { supabase } = await requireAdminPage("/admin/collaborations");
  const { data, error } = await supabase.from("collaborations").select("*").order("created_at", { ascending: false });
  if (error) return <div><h1 className="text-[32px] font-semibold">College collaborations</h1><p className="mt-4 text-mute">Run <code>supabase/007_company.sql</code> in Supabase to enable this.</p></div>;
  return (
    <div>
      <h1 className="text-[32px] font-semibold leading-tight">College collaborations</h1>
      <p className="mt-2 text-mute">Entries appear on /collaborations below the featured engagements.</p>
      <form action={saveCollaboration} className="card mt-6 grid gap-4"><p className="font-medium">Add a collaboration</p><Fields /><button className="btn-red w-fit">Add</button></form>
      <div className="mt-8 grid gap-4">
        {(data ?? []).map((c: any) => (
          <details key={c.id} className="card">
            <summary className="cursor-pointer"><span className="font-medium">{c.institution}</span> — {c.title} {!c.published && <span className="pill ml-2">hidden</span>}</summary>
            <form action={saveCollaboration} className="mt-4 grid gap-4"><Fields c={c} /><button className="btn-ghost w-fit">Save</button></form>
            <form action={deleteCollaboration} className="mt-3"><input type="hidden" name="id" value={c.id} /><button className="text-sm text-[#FF8A8A] underline">Delete</button></form>
          </details>
        ))}
      </div>
    </div>
  );
}
