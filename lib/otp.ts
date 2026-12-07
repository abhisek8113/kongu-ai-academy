import "server-only";
import { sendUserEmail } from "@/lib/notify";

/** Student email OTP is active only when explicitly switched on and both email + service role are configured. */
export const studentOtpEnabled = () =>
  process.env.STUDENT_EMAIL_OTP === "on" && !!process.env.RESEND_API_KEY && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

/** Creates a fresh code (rate-limited in the database) and emails it. Returns false if throttled. */
export async function sendLoginOtp(userId: string, email: string | null | undefined, name?: string | null) {
  const { adminDb } = await import("@/lib/payments");
  const { data: code, error } = await adminDb().rpc("issue_login_otp", { uid: userId });
  if (error) { console.error("[otp]", error.message); return false; }
  if (!code) return false;
  await sendUserEmail(email, `Your Kongu A2 login code: ${code}`,
    `Hi ${name || "there"}, use this one-time code to finish signing in. It expires in 10 minutes and works only once.`,
    { "Verification code": String(code) }, undefined, "Never share this code. Kongu A2 Technologies will never ask for it.");
  return true;
}
