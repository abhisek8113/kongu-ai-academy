"use client";
import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { submitLead } from "@/app/actions";

const KIND_LABEL: Record<string, string> = {
  general: "General enquiry", college: "College collaboration", workshop: "Workshop request", internship: "Internship enquiry",
  corporate: "Corporate training", service: "Technology services", partner: "Partnership",
};

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button className="btn-red w-full" disabled={pending}>{pending ? "Sending…" : label}</button>;
}

export default function LeadForm({ kind = "general", interests, cta = "Send enquiry", org = "College / company", showKind = false, showParticipants = false }: {
  kind?: string; interests?: string[]; cta?: string; org?: string; showKind?: boolean; showParticipants?: boolean;
}) {
  const [state, action] = useFormState(submitLead, null as any);
  const [started, setStarted] = useState("0");
  const [k, setK] = useState(kind);
  useEffect(() => {
    setStarted(String(Date.now()));
    const q = new URLSearchParams(window.location.search).get("type");
    if (q && KIND_LABEL[q]) setK(q);
  }, []);
  if (state?.ok) return (
    <div className="py-8 text-center" role="status">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-madder/15 text-2xl text-cyan">✓</div>
      <p className="mt-4 text-xl font-semibold">Enquiry received</p>
      <p className="mt-2 text-mute">{state.ok}</p>
    </div>
  );
  const err = (n: string) => state?.fields?.[n] && <span className="text-xs font-normal text-[#FF8A8A]">{state.fields[n]}</span>;
  return (
    <form action={action} className="relative grid gap-4" noValidate>
      {showKind ? (
        <label className="label">Enquiry type
          <select name="kind" value={k} onChange={(e) => setK(e.target.value)} className="input">{Object.entries(KIND_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </label>
      ) : <input type="hidden" name="kind" value={k} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="label">Name *<input name="name" required maxLength={80} className="input" autoComplete="name" />{err("name")}</label>
        <label className="label">Mobile number *<input name="phone" type="tel" required inputMode="tel" maxLength={16} className="input" autoComplete="tel" placeholder="10-digit mobile" />{err("phone")}</label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="label">Email<input name="email" type="email" maxLength={120} className="input" autoComplete="email" />{err("email")}</label>
        <label className="label">{org}<input name="institution" maxLength={120} className="input" autoComplete="organization" /></label>
      </div>
      {(interests || showParticipants) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {interests && <label className="label">Topic<select name="interest" className="input">{interests.map((i) => <option key={i}>{i}</option>)}</select></label>}
          {showParticipants && <label className="label">Participants<input name="participants" type="number" min={1} max={5000} className="input" />{err("participants")}</label>}
        </div>
      )}
      <label className="label">Message<textarea name="message" rows={4} maxLength={1500} className="input" /></label>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <input type="hidden" name="started" value={started} />
      {state?.error && <p role="alert" className="rounded-lg border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-3 py-2 text-sm text-[#FFB3B3]">{state.error}</p>}
      <Submit label={cta} />
      <p className="text-xs text-mute">We use your details only to respond to this enquiry. See our <a href="/privacy" className="underline">privacy policy</a>.</p>
    </form>
  );
}
