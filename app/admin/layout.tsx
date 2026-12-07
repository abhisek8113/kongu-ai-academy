import { requireAdminPage } from "@/lib/admin";
import AdminNav from "@/components/AdminNav";
import { roleLabel, can, type Section } from "@/lib/roles";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireAdminPage();
  return (
    <div className="wrap grid gap-8 py-8 lg:grid-cols-[200px_1fr]">
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <p className="kicker">Admin</p>
        <p className="mt-1 font-medium">{profile?.full_name ?? "Administrator"}</p>
        <p className="text-xs text-gold">{roleLabel(profile?.staff_role)}</p>
        <AdminNav allowed={(Object.keys({ overview: 1, activity: 1, students: 1, issues: 1, subscriptions: 1, submissions: 1, labs: 1, announcements: 1, leads: 1, internships: 1, collaborations: 1, batches: 1, certificates: 1 }) as Section[]).filter((x) => can(profile?.staff_role, x))} />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
