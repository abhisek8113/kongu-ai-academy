"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

/** Mandatory authenticator-app (TOTP) second factor for administrators. */
export default function TwoFactor() {
  const sb = createClient();
  const [mode, setMode] = useState<"loading" | "enroll" | "verify">("loading");
  const [factorId, setFactorId] = useState("");
  const [qr, setQr] = useState(""), [secret, setSecret] = useState("");
  const [code, setCode] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);

  useEffect(() => { (async () => {
    const { data, error } = await sb.auth.mfa.listFactors();
    if (error) { window.location.href = "/admin-login"; return; }
    const ok = data.totp.find((f) => f.status === "verified");
    if (ok) { setFactorId(ok.id); setMode("verify"); return; }
    for (const f of data.all.filter((f) => f.status !== "verified")) await sb.auth.mfa.unenroll({ factorId: f.id });
    const en: any = await sb.auth.mfa.enroll({ factorType: "totp", friendlyName: "Kongu A2 Admin " + Date.now() });
    if (en.error) { setErr(en.error.message); return; }
    setFactorId(en.data.id); setQr(en.data.totp.qr_code); setSecret(en.data.totp.secret); setMode("enroll");
  })(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setBusy(true);
    const { error } = await sb.auth.mfa.challengeAndVerify({ factorId, code: code.trim() });
    setBusy(false);
    if (error) { setErr("Wrong or expired code. Use the latest 6-digit code from your app."); setCode(""); return; }
    window.location.href = "/admin";
  }

  if (mode === "loading") return <p className="text-mute">Checking security…</p>;
  return (
    <form onSubmit={submit}>
      <p className="kicker">Two-factor authentication</p>
      <h1 className="mt-2 text-2xl font-semibold">{mode === "enroll" ? "Set up your authenticator" : "Enter your 6-digit code"}</h1>
      {mode === "enroll" ? (
        <>
          <p className="mt-2 text-sm text-mute">Admin access requires 2FA. Scan this QR with Google Authenticator, Microsoft Authenticator or Authy, then enter the code it shows.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qr} alt="Authenticator QR code" className="mx-auto mt-4 h-48 w-48 rounded-lg bg-white p-2" />
          <p className="mt-2 break-all text-center text-xs text-mute">Can&apos;t scan? Enter key: <code>{secret}</code></p>
        </>
      ) : <p className="mt-2 text-sm text-mute">Open your authenticator app and enter the current code for Kongu A2 Technologies.</p>}
      <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" autoFocus placeholder="123456" className="input mt-4 text-center text-2xl tracking-[.4em]" aria-label="6-digit code" />
      {err && <p className="mt-2 text-sm text-[#FF8A8A]" role="alert">{err}</p>}
      <button disabled={code.length !== 6 || busy} className="btn-red mt-4 w-full">{busy ? "Verifying…" : "Verify"}</button>
    </form>
  );
}
