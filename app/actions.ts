"use server";

import { notifyAdmin, sendUserEmail } from "@/lib/notify";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient, getUserAndProfile } from "@/lib/supabase/server";
import { logActivity } from "@/lib/activity";
import { can, STAFF_ROLES, type Section } from "@/lib/roles";
import { studentOtpEnabled, sendLoginOtp } from "@/lib/otp";

const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const origin = () => process.env.NEXT_PUBLIC_SITE_URL || headers().get("origin") || "https://www.kongua2technologies.com";

export async function signOut(): Promise<{ ok: true } | { error: string }> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) await logActivity(supabase, user, "logout").catch(() => {});
  // Revokes this session's refresh token at Supabase and clears the auth cookies.
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) return { error: error.message };
  return { ok: true };
}

export async function signIn(_: unknown, f: FormData) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: s(f, "email"), password: s(f, "password") });
  if (error) return { error: error.message === "Invalid login credentials" ? "Wrong email or password." : error.message };
  // Separate doors: the admin account can only sign in on the admin login, students only on the student login.
  const portal = s(f, "portal") === "admin" ? "admin" : "student";
  const { data: prof } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
  const isAdmin = prof?.role === "admin";
  if (portal === "student" && isAdmin) {
    await supabase.auth.signOut({ scope: "local" });
    return { error: "This is the administrator account. Please use the Admin login." };
  }
  if (portal === "admin" && !isAdmin) {
    await supabase.auth.signOut({ scope: "local" });
    await logActivity(supabase, data.user, "admin_login_denied").catch(() => {});
    return { error: "This account does not have administrator access." };
  }
  await logActivity(supabase, data.user, portal === "admin" ? "admin_login" : "login");
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  await sendUserEmail(data.user.email, "New sign-in to your Kongu A2 Technologies account",
    "A new login to your Kongu A2 Technologies account was detected.",
    { Account: data.user.email ?? "", "Date & time (IST)": when, Device: (headers().get("user-agent") || "Unknown").slice(0, 160), Portal: portal === "admin" ? "Admin console" : "Student portal" },
    { label: "Review my account", path: "/account/password" }, "If this was not you, reset your password immediately and contact us on WhatsApp.");
  const next = s(f, "next");
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "";
  if (portal === "student" && studentOtpEnabled()) {
    await sendLoginOtp(data.user.id, data.user.email, null);
    redirect(`/verify-login${safe && !safe.startsWith("/admin") ? `?next=${encodeURIComponent(safe)}` : ""}`);
  }
  redirect(portal === "admin" ? (safe.startsWith("/admin") ? safe : "/admin") : (safe && !safe.startsWith("/admin") ? safe : "/dashboard"));
}

export async function signUp(_: unknown, f: FormData) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email: s(f, "email"),
    password: s(f, "password"),
    options: {
      data: { full_name: s(f, "full_name"), phone: s(f, "phone"), institution: s(f, "institution") },
      emailRedirectTo: `${origin()}/auth/callback?next=/dashboard`,
    },
  });
  if (error) return { error: error.message };
  if (!data.session) return { ok: "Account created. Confirm your email, then wait for Kongu A2 Technologies to approve your account — you'll be able to track labs and enrol once approved." };
  redirect("/dashboard");
}

export async function submitEnquiry(_: unknown, f: FormData) {
  // spam: honeypot filled, or submitted faster than a human could type
  if (s(f, "website") || Date.now() - Number(s(f, "started") || 0) < 2500) return { ok: "Thank you! We'll contact you within 48 hours." };
  const name = s(f, "name").slice(0, 80), institution = s(f, "institution").slice(0, 120);
  const phone = s(f, "phone").replace(/[^\d+]/g, "");
  const email = s(f, "email").slice(0, 120);
  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Please enter your name.";
  if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) fields.phone = "Enter a valid 10-digit Indian mobile number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Enter a valid email address.";
  if (institution.length < 2) fields.institution = "Please enter your college, institution or company.";
  const participants = s(f, "participants") ? parseInt(s(f, "participants")) : null;
  if (participants !== null && (!Number.isFinite(participants) || participants < 1 || participants > 5000)) fields.participants = "1–5000";
  if (Object.keys(fields).length) return { error: "Please check the highlighted fields.", fields };
  const supabase = createClient();
  const interest = s(f, "interest").slice(0, 80) || "General";
  const date = s(f, "preferred_date");
  const message = [date && `Preferred date: ${date}`, s(f, "message").slice(0, 1000)].filter(Boolean).join("\n") || null;
  const { error } = await supabase.from("enquiries").insert({ name, phone, institution, email: email || null, interest, participants, message });
  if (error) return { error: "We couldn't save your request. Please WhatsApp +91 95145 24599 — we'll book you in directly." };
  const { data: { user } } = await supabase.auth.getUser();
  await logActivity(supabase, user, "enquiry", { institution, interest, participants }, name);
  return { ok: "Thank you! We'll contact you within 48 hours to fix your free demo." };
}

export async function requestEnrolment(f: FormData) {
  const { supabase, user, profile } = await getUserAndProfile();
  if (!user) redirect("/login?next=/programmes");
  if (profile?.status !== "approved") redirect("/dashboard");
  const batch_id = Number(f.get("batch_id"));
  await supabase.from("enrolments").insert({ user_id: user.id, batch_id });
  const { data: b } = await supabase.from("batches").select("title").eq("id", batch_id).maybeSingle();
  await logActivity(supabase, user, "enrol_request", { batch: b?.title ?? batch_id });
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function toggleLab(f: FormData) {
  const { supabase, user, profile } = await getUserAndProfile();
  if (!user) redirect("/login");
  if (profile?.status !== "approved") redirect("/dashboard");
  const lab_id = s(f, "lab_id"), path = s(f, "path"), done = s(f, "done") === "1";
  if (done) await supabase.from("lab_progress").delete().eq("user_id", user.id).eq("lab_id", lab_id);
  else await supabase.from("lab_progress").upsert({ user_id: user.id, lab_id, submission_url: s(f, "submission_url") || null });
  await logActivity(supabase, user, done ? "lab_undo" : "lab_complete", { lab: lab_id, title: s(f, "title") || lab_id });
  if (!done) await sendUserEmail(user.email, `Lab completed: ${s(f, "title") || lab_id}`, `Well done, ${profile?.full_name || "student"}! Your laboratory has been marked complete.`,
    { Laboratory: s(f, "title") || lab_id, "Completed on": new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "long" }) }, { label: "View my progress", path: "/dashboard" });
  revalidatePath(path);
  revalidatePath("/dashboard");
}

/** Called from the lab page when a student opens the notebook in Colab. */
export async function logColabOpen(lab: string, title: string) {
  const { supabase, user } = await getUserAndProfile();
  if (user) await logActivity(supabase, user, "colab_open", { lab, title });
}

async function requireAdmin(section: Section) {
  const ctx = await getUserAndProfile();
  if (!ctx.user || ctx.profile?.role !== "admin") redirect("/dashboard");
  if (!can(ctx.profile?.staff_role, section)) redirect("/admin?denied=1");
  if (process.env.ADMIN_MFA !== "off") {
    const { data: aal } = await ctx.supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal?.currentLevel !== "aal2") redirect("/admin-2fa");
  }
  return ctx;
}

export async function updateEnquiryStatus(f: FormData) {
  const { supabase, user } = await requireAdmin("leads");
  const status = s(f, "status");
  await supabase.from("enquiries").update({ status }).eq("id", Number(f.get("id")));
  await logActivity(supabase, user, "admin_lead", { lead: s(f, "name"), status });
  revalidatePath("/admin");
}

export async function createBatch(f: FormData) {
  const { supabase, user } = await requireAdmin("batches");
  const title = s(f, "title");
  await supabase.from("batches").insert({
    title, track: s(f, "track"), institution: s(f, "institution") || null,
    starts_on: s(f, "starts_on") || null, ends_on: s(f, "ends_on") || null, seats: Number(f.get("seats")) || 60,
  });
  await logActivity(supabase, user, "admin_batch", { batch: title });
  revalidatePath("/admin");
  revalidatePath("/programmes");
}

export async function toggleBatch(f: FormData) {
  const { supabase, user } = await requireAdmin("batches");
  const open = s(f, "open") === "1";
  await supabase.from("batches").update({ is_open: open }).eq("id", Number(f.get("id")));
  await logActivity(supabase, user, "admin_batch_toggle", { batch: s(f, "title"), open });
  revalidatePath("/admin");
  revalidatePath("/programmes");
}

export async function updateEnrolment(f: FormData) {
  const { supabase, user } = await requireAdmin("batches");
  const status = s(f, "status");
  await supabase.from("enrolments").update({ status }).eq("id", Number(f.get("id")));
  await logActivity(supabase, user, "admin_enrolment", { student: s(f, "student"), batch: s(f, "batch"), status });
  revalidatePath("/admin");
}

export async function issueCertificate(f: FormData) {
  const { supabase, user } = await requireAdmin("certificates");
  const year = new Date().getFullYear();
  const id = `KAA-${year}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const recipient = s(f, "recipient_name"), programme = s(f, "programme");
  await supabase.from("certificates").insert({
    id, user_id: s(f, "user_id") || null, recipient_name: recipient, programme, institution: s(f, "institution") || null,
  });
  await logActivity(supabase, user, "admin_certificate", { id, recipient, programme });
  revalidatePath("/admin");
}

export async function setStudentStatus(f: FormData) {
  const { supabase, user } = await requireAdmin("students_edit");
  const status = s(f, "status");
  if (!["approved", "rejected", "pending", "suspended"].includes(status)) return;
  const id = s(f, "id");
  await supabase.from("profiles").update({ status }).eq("id", id).neq("role", "admin");
  await logActivity(supabase, user, "admin_approval", { student: s(f, "name"), status });
  revalidatePath("/admin");
  revalidatePath("/admin/students");
  revalidatePath(`/admin/students/${id}`);
}

// ───────────── Password reset ─────────────
export async function requestPasswordReset(_: unknown, f: FormData) {
  const email = s(f, "email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter the email you signed up with." };
  const supabase = createClient();
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin()}/auth/callback?next=/account/password` });
  // Same answer whether or not the email exists, so accounts can't be discovered.
  return { ok: "If an account exists for that email, a reset link is on its way. Check your inbox and spam folder." };
}

export async function updatePassword(_: unknown, f: FormData) {
  const pw = s(f, "password"), pw2 = s(f, "password2");
  if (pw.length < 8) return { error: "Use at least 8 characters." };
  if (pw !== pw2) return { error: "The two passwords don't match." };
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Your reset link has expired. Request a new one." };
  const { error } = await supabase.auth.updateUser({ password: pw });
  if (error) return { error: error.message };
  return { ok: "Password updated. You're signed in." };
}

// ───────────── Support tickets ─────────────
const CATEGORIES = ["Laboratory not loading", "Code execution failure", "Incorrect output", "Login problem", "Logout problem", "Access problem", "Payment issue", "Dataset issue", "Task submission issue", "Website performance", "Other technical issue", "General query"];
const SEVERITIES = ["Low", "Medium", "High", "Critical"];
const TICKET_STATUS = ["New", "Under Review", "In Progress", "Waiting for Student", "Resolved", "Closed"];

export async function createTicket(_: unknown, f: FormData) {
  const { supabase, user, profile } = await getUserAndProfile();
  if (!user) return { error: "Please log in to report an issue." };
  const category = s(f, "category"), severity = s(f, "severity") || "Medium";
  const description = s(f, "description").slice(0, 4000);
  if (!CATEGORIES.includes(category)) return { error: "Choose an issue category." };
  if (!SEVERITIES.includes(severity)) return { error: "Choose a severity." };
  if (description.length < 5) return { error: "Please describe what happened (at least a few words)." };
  const { data, error } = await supabase.from("support_tickets").insert({
    user_id: user.id, student_name: profile?.full_name || user.email, lab: s(f, "lab").slice(0, 200) || null,
    category, severity, description, error_message: s(f, "error_message").slice(0, 4000) || null,
    browser: s(f, "browser").slice(0, 400) || null, page_url: s(f, "page_url").slice(0, 400) || null,
  }).select("id").single();
  if (error || !data) return { error: "We couldn't save your report. Please WhatsApp +91 95145 24599." };
  await logActivity(supabase, user, "ticket_new", { id: data.id, category, lab: s(f, "lab") });
  await notifyAdmin(`${["High", "Critical"].includes(severity) ? "⚠ " : ""}Issue #${data.id}: ${category} (${severity})`, { Student: profile?.full_name || user.email || "", Lab: s(f, "lab"), Page: s(f, "page_url"), Description: description, Error: s(f, "error_message") }, `/admin/issues/${data.id}`);
  revalidatePath("/dashboard");
  return { ok: `Issue #${data.id} reported. You can follow it under Dashboard → My issues.`, id: data.id };
}

export async function replyToTicket(f: FormData) {
  const { supabase, user, profile } = await getUserAndProfile();
  if (!user) redirect("/login");
  const id = Number(f.get("ticket_id")), body = s(f, "body").slice(0, 4000);
  if (!id || !body) return;
  const isAdmin = profile?.role === "admin";
  const internal = isAdmin && s(f, "internal") === "1";
  await supabase.from("support_ticket_messages").insert({
    ticket_id: id, author_id: user.id, author_name: isAdmin ? "Kongu A2 Technologies" : profile?.full_name || user.email, body, internal,
  });
  if (isAdmin) await logActivity(supabase, user, internal ? "admin_ticket_note" : "admin_ticket_reply", { id });
  revalidatePath(isAdmin ? `/admin/issues/${id}` : `/dashboard/issues/${id}`);
}

export async function updateTicket(f: FormData) {
  const { supabase, user } = await requireAdmin("issues");
  const id = Number(f.get("id"));
  const status = s(f, "status"), severity = s(f, "severity");
  const patch: Record<string, unknown> = {};
  if (TICKET_STATUS.includes(status)) patch.status = status;
  if (SEVERITIES.includes(severity)) patch.severity = severity;
  if (s(f, "assign") === "me") patch.assigned_to = user!.id;
  if (s(f, "assign") === "none") patch.assigned_to = null;
  await supabase.from("support_tickets").update(patch).eq("id", id);
  await logActivity(supabase, user, "admin_ticket_update", { id, ...patch });
  revalidatePath(`/admin/issues/${id}`);
  revalidatePath("/admin/issues");
}

// ───────────── Labs: publishing + executions ─────────────
export async function setLabPublished(f: FormData) {
  const { supabase, user } = await requireAdmin("labs");
  const lab_id = s(f, "lab_id"), published = s(f, "published") === "1";
  await supabase.from("lab_settings").upsert({ lab_id, published, updated_at: new Date().toISOString() });
  await logActivity(supabase, user, "admin_lab_publish", { lab: lab_id, title: s(f, "title"), published });
  revalidatePath("/admin/labs");
  revalidatePath("/", "layout");
}

export async function logExecution(lab_id: string, ok: boolean, error: string | null, duration_ms: number) {
  const { supabase, user } = await getUserAndProfile();
  if (!user) return;
  await supabase.from("lab_executions").insert({ user_id: user.id, lab_id: lab_id.slice(0, 120), ok, error: error?.slice(0, 1000) ?? null, duration_ms: Math.round(duration_ms) });
}

// ───────────── Announcements + notifications ─────────────
export async function saveAnnouncement(f: FormData) {
  const { supabase, user } = await requireAdmin("announcements");
  const id = Number(f.get("id")) || null;
  const title = s(f, "title").slice(0, 160), body = s(f, "body").slice(0, 4000);
  if (s(f, "delete") === "1" && id) {
    await supabase.from("announcements").delete().eq("id", id);
  } else if (s(f, "toggle") === "1" && id) {
    await supabase.from("announcements").update({ published: s(f, "published") === "1", updated_at: new Date().toISOString() }).eq("id", id);
  } else if (title.length >= 3 && body) {
    await supabase.from("announcements").insert({ title, body, published: true });
    await logActivity(supabase, user, "admin_announcement", { title });
  }
  revalidatePath("/admin/announcements");
  revalidatePath("/dashboard");
}

export async function markNotificationsRead() {
  const { supabase, user } = await getUserAndProfile();
  if (!user) return;
  await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", user.id).is("read_at", null);
  revalidatePath("/notifications");
  revalidatePath("/", "layout");
}

export async function setRole(f: FormData) {
  const { supabase, user } = await requireAdmin("roles");
  const id = s(f, "id"), role = s(f, "role");
  if (id === user!.id || !(role === "student" || role in STAFF_ROLES)) return;
  const patch = role === "student" ? { role: "student", staff_role: null } : { role: "admin", staff_role: role === "super" ? null : role, status: "approved" };
  await supabase.from("profiles").update(patch).eq("id", id);
  await logActivity(supabase, user, "admin_set_role", { target: id, role });
  revalidatePath("/admin/students"); revalidatePath(`/admin/students/${id}`);
}

// ---------- Memberships, submissions, platform settings ----------
export async function requestMembership(plan: string) {
  const supabase = createClient();
  const { data, error } = await supabase.rpc("request_membership", { plan: String(plan).slice(0, 40) });
  if (error) return { error: "Please log in first." };
  return { ok: data as string };
}

export async function grantAccess(f: FormData) {
  const { supabase, user } = await requireAdmin("subscriptions");
  const target = s(f, "user_id"), days = Math.min(Math.max(parseInt(s(f, "days")) || 30, 1), 3650);
  const plan = s(f, "plan_id") || null, note = s(f, "note").slice(0, 300) || null;
  const { data: cur } = await supabase.from("subscriptions").select("ends_at").eq("user_id", target).in("status", ["active", "trial"]).order("ends_at", { ascending: false }).limit(1).maybeSingle();
  const base = cur?.ends_at && new Date(cur.ends_at) > new Date() ? new Date(cur.ends_at) : new Date();
  const ends = new Date(base.getTime() + days * 86400000).toISOString();
  await supabase.from("subscriptions").insert({ user_id: target, plan_id: plan, status: s(f, "trial") ? "trial" : "active", source: "complimentary", ends_at: ends, note, granted_by: user.id });
  await logActivity(supabase, user, "admin_grant_access", { target, days, plan, note });
  revalidatePath("/admin/subscriptions"); revalidatePath(`/admin/students/${target}`);
}

export async function revokeAccess(f: FormData) {
  const { supabase, user } = await requireAdmin("subscriptions");
  const id = Number(s(f, "id"));
  const { data } = await supabase.from("subscriptions").update({ status: "cancelled", ends_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq("id", id).select("user_id").single();
  await logActivity(supabase, user, "admin_revoke_access", { id, target: data?.user_id });
  revalidatePath("/admin/subscriptions");
}

export async function savePlan(f: FormData) {
  const { supabase, user } = await requireAdmin("subscriptions");
  const id = s(f, "id"), rupees = Number(s(f, "price"));
  if (!/^[a-z0-9-]{2,40}$/.test(id) || !(rupees >= 0 && rupees <= 1000000)) return;
  const row = { id, name: s(f, "name").slice(0, 80) || id, description: s(f, "description").slice(0, 300), price_paise: Math.round(rupees * 100),
    period_days: Math.min(Math.max(parseInt(s(f, "period_days")) || 30, 1), 3650), active: s(f, "active") === "1",
    features: s(f, "features").split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 12), updated_at: new Date().toISOString() };
  await supabase.from("subscription_plans").upsert(row);
  await logActivity(supabase, user, "admin_plan", { id, price: rupees, active: row.active });
  revalidatePath("/admin/subscriptions"); revalidatePath("/pricing");
}

export async function setPublicLab(f: FormData) {
  const { supabase, user } = await requireAdmin("labs");
  const lab = s(f, "lab").slice(0, 200);
  if (!lab) return;
  await supabase.from("platform_settings").upsert({ key: "public_lab", value: lab, is_public: true, updated_at: new Date().toISOString() });
  await supabase.from("lab_settings").upsert({ lab_id: lab, published: true, updated_at: new Date().toISOString() });
  await logActivity(supabase, user, "admin_public_lab", { lab });
  revalidatePath("/admin/labs");
}

export async function submitTask(input: { lab: string; task: string; answer: string; output?: string; passed?: boolean | null }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Log in to save submissions." };
  const answer = String(input.answer ?? "").slice(0, 20000);
  if (answer.trim().length < 2) return { error: "Write your answer first." };
  const status = input.passed === true ? "passed" : input.passed === false ? "needs_work" : "submitted";
  const { error } = await supabase.from("task_submissions").insert({ user_id: user.id, lab_id: String(input.lab).slice(0, 200), task_id: String(input.task).slice(0, 100), answer, output: input.output ? String(input.output).slice(0, 20000) : null, auto_passed: input.passed ?? null, status });
  if (error) return { error: "You need an active membership to submit for this lab." };
  await logActivity(supabase, user, "task_submit", { lab: input.lab, task: input.task, status });
  if (status === "passed") await sendUserEmail(user.email, "Task passed ✔", "Your submission was automatically evaluated and passed.", { Laboratory: String(input.lab), Task: String(input.task), Result: "Passed" }, { label: "See my submissions", path: "/dashboard/submissions" });
  return { ok: true, status };
}

export async function reviewSubmission(f: FormData) {
  const { supabase, user } = await requireAdmin("submissions");
  const id = Number(s(f, "id")), status = s(f, "status");
  if (!["approved", "rejected", "needs_work", "passed"].includes(status)) return;
  await supabase.from("task_submissions").update({ status, feedback: s(f, "feedback").slice(0, 4000) || null, reviewed_by: user.id, reviewed_at: new Date().toISOString() }).eq("id", id);
  await logActivity(supabase, user, "admin_review", { id, status });
  const { data: sub } = await supabase.from("task_submissions").select("lab_id, task_id, user_id").eq("id", id).maybeSingle();
  const { data: stu } = sub ? await supabase.from("profiles").select("email, full_name").eq("id", sub.user_id).maybeSingle() : { data: null };
  if (stu) await sendUserEmail(stu.email, `Your submission was reviewed: ${status.replace("_", " ")}`, `Hi ${stu.full_name || "student"}, your trainer has reviewed your submission.`,
    { Laboratory: sub!.lab_id, Task: sub!.task_id, Result: status.replace("_", " "), Feedback: s(f, "feedback").slice(0, 600) }, { label: "Open my submissions", path: "/dashboard/submissions" });
  revalidatePath("/admin/submissions");
}

// ---------- Admin: create accounts and set passwords ----------
function strongPassword() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const b = crypto.getRandomValues(new Uint8Array(10));
  return "Kai-" + Array.from(b, (x) => a[x % a.length]).join("");
}

export async function adminCreateUser(_: unknown, f: FormData) {
  const { supabase, user } = await requireAdmin("students_edit");
  const email = s(f, "email").toLowerCase(), full_name = s(f, "full_name").slice(0, 120);
  const password = s(f, "password") || strongPassword();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email." };
  if (full_name.length < 2) return { error: "Enter the student's name." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  const meta = { full_name, phone: s(f, "phone").slice(0, 20), institution: s(f, "institution").slice(0, 160) };
  let id: string | undefined, confirmed = false;
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { adminDb } = await import("@/lib/payments");
    const { data, error } = await adminDb().auth.admin.createUser({ email, password, email_confirm: true, user_metadata: meta });
    if (error) return { error: error.message.includes("already") ? "An account with this email already exists." : error.message };
    id = data.user?.id; confirmed = true;
  } else {
    const { createClient: anon } = await import("@supabase/supabase-js");
    const sb = anon(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: meta, emailRedirectTo: `${origin()}/auth/callback?next=/dashboard` } });
    if (error) return { error: error.message };
    if (!data.user?.identities?.length) return { error: "An account with this email already exists." };
    id = data.user?.id;
  }
  if (!id) return { error: "Account could not be created." };
  // Approve (and optionally grant access) with the admin's own session, so the database checks still apply.
  if (s(f, "approve")) await supabase.from("profiles").update({ status: "approved" }).eq("id", id);
  const days = parseInt(s(f, "days")) || 0;
  if (days > 0) await supabase.from("subscriptions").insert({ user_id: id, status: "active", source: "complimentary", ends_at: new Date(Date.now() + Math.min(days, 3650) * 86400000).toISOString(), note: "Created by admin", granted_by: user.id });
  await logActivity(supabase, user, "admin_create_user", { target: id, email, days });
  revalidatePath("/admin/students");
  return { ok: true, id, email, password, confirmed };
}

export async function adminSetPassword(_: unknown, f: FormData) {
  const { supabase, user } = await requireAdmin("students_edit");
  const id = s(f, "user_id");
  const { data: prof } = await supabase.from("profiles").select("email, role").eq("id", id).maybeSingle();
  if (!prof) return { error: "Student not found." };
  if (prof.role === "admin") return { error: "Change your own password from the account page." };
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { error } = await supabase.auth.resetPasswordForEmail(prof.email, { redirectTo: `${origin()}/auth/callback?next=/account/password` });
    if (error) return { error: error.message };
    await logActivity(supabase, user, "admin_password_reset", { target: id, via: "email" });
    return { ok: true, emailed: true, email: prof.email };
  }
  const password = s(f, "password") || strongPassword();
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  const { adminDb } = await import("@/lib/payments");
  const { error } = await adminDb().auth.admin.updateUserById(id, { password });
  if (error) return { error: error.message };
  await logActivity(supabase, user, "admin_password_reset", { target: id, via: "set" });
  return { ok: true, password, email: prof.email };
}

// ───────────── Kongu A2 Technologies: leads & internships ─────────────
const KINDS = ["general", "college", "workshop", "internship", "corporate", "service", "partner"];

/** Every company enquiry form (general, college, workshop, corporate, service, partner) posts here. */
export async function submitLead(_: unknown, f: FormData) {
  if (s(f, "website") || Date.now() - Number(s(f, "started") || 0) < 2500) return { ok: "Thank you! We'll get back to you within 48 hours." };
  const kind = KINDS.includes(s(f, "kind")) ? s(f, "kind") : "general";
  const name = s(f, "name").slice(0, 80), phone = s(f, "phone").replace(/[^\d+]/g, ""), email = s(f, "email").slice(0, 120);
  const institution = s(f, "institution").slice(0, 120) || "Individual";
  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Please enter your name.";
  if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) fields.phone = "Enter a valid 10-digit Indian mobile number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Enter a valid email address.";
  const participants = s(f, "participants") ? parseInt(s(f, "participants")) : null;
  if (participants !== null && (!Number.isFinite(participants) || participants < 1 || participants > 5000)) fields.participants = "1–5000";
  if (Object.keys(fields).length) return { error: "Please check the highlighted fields.", fields };
  const interest = (s(f, "interest") || kind).slice(0, 80);
  const message = [s(f, "preferred_date") && `Preferred date: ${s(f, "preferred_date")}`, s(f, "message").slice(0, 1500)].filter(Boolean).join("\n") || null;
  const supabase = createClient();
  const row = { name, phone, institution, email: email || null, interest, participants, message };
  let { error } = await supabase.from("enquiries").insert({ ...row, kind });
  if (error && /kind/.test(error.message)) ({ error } = await supabase.from("enquiries").insert({ ...row, interest: `[${kind}] ${interest}`.slice(0, 80) }));
  if (error) return { error: "We couldn't save your enquiry. Please WhatsApp +91 95145 24599 and we'll respond directly." };
  const { data: { user } } = await supabase.auth.getUser();
  await logActivity(supabase, user, "enquiry", { institution, interest, kind }, name);
  await notifyAdmin(`New ${kind} enquiry: ${name}`, { Name: name, Phone: phone, Email: email, Institution: institution, Interest: interest, Participants: participants ?? "", Message: message ?? "" }, "/admin/leads");
  return { ok: "Thank you! Our team will contact you within 48 hours." };
}

function appCode() {
  const y = new Date().getFullYear().toString().slice(2);
  const r = Array.from(crypto.getRandomValues(new Uint8Array(6))).map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  return `KA2-${y}-${r}`;
}

export async function applyInternship(_: unknown, f: FormData) {
  if (s(f, "website") || Date.now() - Number(s(f, "started") || 0) < 3000) return { error: "Please try again." };
  const v = (k: string, n = 120) => s(f, k).slice(0, n);
  const name = v("name", 80), email = v("email"), phone = s(f, "phone").replace(/[^\d+]/g, ""), college = v("college"), domain = v("domain", 80);
  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Enter a valid email address.";
  if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) fields.phone = "Enter a valid 10-digit Indian mobile number.";
  if (college.length < 2) fields.college = "Please enter your college.";
  if (!domain) fields.domain = "Choose an internship domain.";
  const file = f.get("resume");
  const hasFile = file instanceof File && file.size > 0;
  if (hasFile && (file.type !== "application/pdf" || file.size > 2 * 1024 * 1024)) fields.resume = "Upload a PDF under 2 MB.";
  if (Object.keys(fields).length) return { error: "Please check the highlighted fields.", fields };

  const supabase = createClient();
  const app_code = appCode();
  let resume_path: string | null = null;
  if (hasFile) {
    resume_path = `${new Date().toISOString().slice(0, 7)}/${app_code}.pdf`;
    const up = await supabase.storage.from("resumes").upload(resume_path, file as File, { contentType: "application/pdf", upsert: false });
    if (up.error) return { error: "Your resume couldn't be uploaded. Try again, or submit without it and email it to abhisekmurugesan@gmail.com." };
  }
  const { error } = await supabase.from("internship_applications").insert({
    app_code, name, email, phone, college, domain, resume_path,
    department: v("department") || null, degree: v("degree") || null, current_year: v("current_year", 20) || null,
    mode: v("mode", 20) || null, duration: v("duration", 20) || null, notes: v("notes", 1500) || null,
  });
  if (error) return { error: "We couldn't save your application. Please WhatsApp +91 95145 24599." };
  const { data: { user } } = await supabase.auth.getUser();
  await logActivity(supabase, user, "internship_apply", { domain, college, code: app_code }, name);
  await notifyAdmin(`New internship application: ${name} (${domain})`, { Code: app_code, Name: name, Email: email, Phone: phone, College: college, Domain: domain, Mode: v("mode", 20), Duration: v("duration", 20), Resume: resume_path ? "Uploaded" : "Not attached", Notes: v("notes", 1500) }, "/admin/internships");
  return { ok: app_code };
}

export async function checkApplication(_: unknown, f: FormData) {
  const supabase = createClient();
  const { data, error } = await supabase.rpc("application_status", { code: s(f, "code"), mail: s(f, "email") });
  if (error || !data?.length) return { error: "No application matches that ID and email." };
  return { app: data[0] as { app_code: string; domain: string; status: string; created_at: string } };
}

export async function updateApplication(f: FormData) {
  const { supabase, user } = await requireAdmin("internships");
  const status = s(f, "status"), admin_note = s(f, "admin_note").slice(0, 1000) || null;
  await supabase.from("internship_applications").update({ status, admin_note, updated_at: new Date().toISOString() }).eq("id", Number(f.get("id")));
  await logActivity(supabase, user, "admin_application", { code: s(f, "code"), status });
  revalidatePath("/admin/internships");
}

export async function saveCollaboration(f: FormData) {
  const { supabase } = await requireAdmin("collaborations");
  const row = {
    institution: s(f, "institution").slice(0, 160), city: s(f, "city") || null, title: s(f, "title").slice(0, 200),
    detail: s(f, "detail").slice(0, 2000) || null, held_on: s(f, "held_on") || null,
    photo_url: s(f, "photo_url") || null, video_url: s(f, "video_url") || null, published: f.get("published") === "on",
  };
  if (!row.institution || !row.title) return;
  const id = Number(f.get("id") || 0);
  if (id) await supabase.from("collaborations").update(row).eq("id", id);
  else await supabase.from("collaborations").insert(row);
  revalidatePath("/admin/collaborations"); revalidatePath("/collaborations");
}

export async function deleteCollaboration(f: FormData) {
  const { supabase } = await requireAdmin("collaborations");
  await supabase.from("collaborations").delete().eq("id", Number(f.get("id")));
  revalidatePath("/admin/collaborations"); revalidatePath("/collaborations");
}
