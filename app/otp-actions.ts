"use server";

import { redirect } from "next/navigation";
import { getUserAndProfile } from "@/lib/supabase/server";
import { sendLoginOtp } from "@/lib/otp";
import { logActivity } from "@/lib/activity";

export async function verifyOtp(_: unknown, f: FormData) {
  const { supabase, user } = await getUserAndProfile();
  if (!user) redirect("/login");
  const code = String(f.get("code") ?? "").replace(/\D/g, "").slice(0, 6);
  if (code.length !== 6) return { error: "Enter the 6-digit code from your email." };
  const { data, error } = await supabase.rpc("verify_login_otp", { code });
  if (error) return { error: "Verification failed. Please try again." };
  if (data === "ok") {
    await logActivity(supabase, user, "login_otp_ok");
    const next = String(f.get("next") ?? "");
    redirect(next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/admin") ? next : "/dashboard");
  }
  await logActivity(supabase, user, "login_otp_fail", { result: data });
  if (data === "locked") return { error: "Too many wrong codes. Tap “Send a new code” to get another one." };
  if (data === "expired") return { error: "That code has expired. Tap “Send a new code”." };
  return { error: "Wrong code. Check the latest email and try again." };
}

export async function resendOtp() {
  const { user, profile } = await getUserAndProfile();
  if (!user) redirect("/login");
  const ok = await sendLoginOtp(user.id, user.email, profile?.full_name);
  return ok ? { ok: "A new code has been sent to your email." } : { error: "Please wait a minute before requesting another code." };
}
