"use client";
import { useFormState, useFormStatus } from "react-dom";
import { useState } from "react";
import { verifyOtp, resendOtp } from "@/app/otp-actions";

function Submit() { const { pending } = useFormStatus(); return <button disabled={pending} className="btn-red mt-4 w-full">{pending ? "Verifying…" : "Verify & continue"}</button>; }

export default function OtpForm({ next }: { next: string }) {
  const [state, action] = useFormState(verifyOtp, null as any);
  const [msg, setMsg] = useState<{ ok?: string; error?: string } | null>(null);
  return (
    <form action={action}>
      <p className="kicker">Two-step verification</p>
      <h1 className="mt-2 text-2xl font-semibold">Check your email</h1>
      <p className="mt-2 text-sm text-mute">We sent a 6-digit code to your registered email. It expires in 10 minutes.</p>
      <input type="hidden" name="next" value={next} />
      <input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} autoFocus placeholder="123456" className="input mt-4 text-center text-2xl tracking-[.4em]" aria-label="6-digit code" />
      {state?.error && <p className="mt-2 text-sm text-[#FF8A8A]" role="alert">{state.error}</p>}
      {msg?.ok && <p className="mt-2 text-sm text-green-400">{msg.ok}</p>}
      {msg?.error && <p className="mt-2 text-sm text-[#FF8A8A]">{msg.error}</p>}
      <Submit />
      <button type="button" onClick={async () => setMsg(await resendOtp())} className="mt-3 w-full text-sm text-mute underline">Send a new code</button>
    </form>
  );
}
