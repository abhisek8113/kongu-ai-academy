"use client";
import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { applyInternship, checkApplication } from "@/app/actions";
import { internships, internshipModes, internshipDurations } from "@/lib/company";

function Submit() {
  const { pending } = useFormStatus();
  return <button className="btn-red w-full" disabled={pending}>{pending ? "Submitting application…" : "Submit application"}</button>;
}

export default function InternshipForm() {
  const [state, action] = useFormState(applyInternship, null as any);
  const [started, setStarted] = useState("0");
  const [domain, setDomain] = useState("");
  useEffect(() => {
    setStarted(String(Date.now()));
    const d = new URLSearchParams(window.location.search).get("domain");
    const m = internships.find((i) => i.slug === d);
    if (m) setDomain(m.title);
  }, []);
  if (state?.ok) return (
    <div className="py-10 text-center" role="status">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-madder/15 text-3xl text-cyan">✓</div>
      <p className="mt-5 text-2xl font-semibold">Application submitted</p>
      <p className="mt-3 text-mute">Your application ID</p>
      <p className="mt-1 font-mono text-2xl tracking-wider text-gold">{state.ok}</p>
      <p className="mx-auto mt-4 max-w-sm text-sm text-mute">Save this ID. Use it with your email on the internships page to track your status. We review applications within 3–5 working days.</p>
    </div>
  );
  const err = (n: string) => state?.fields?.[n] && <span className="text-xs font-normal text-[#FF8A8A]">{state.fields[n]}</span>;
  return (
    <form action={action} className="relative grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="label">Full name *<input name="name" required maxLength={80} className="input" autoComplete="name" />{err("name")}</label>
        <label className="label">Email *<input name="email" type="email" required maxLength={120} className="input" autoComplete="email" />{err("email")}</label>
        <label className="label">Mobile number *<input name="phone" type="tel" required inputMode="tel" maxLength={16} className="input" autoComplete="tel" />{err("phone")}</label>
        <label className="label">College *<input name="college" required maxLength={120} className="input" />{err("college")}</label>
        <label className="label">Department<input name="department" maxLength={120} className="input" placeholder="e.g. Computer Science" /></label>
        <label className="label">Degree<input name="degree" maxLength={120} className="input" placeholder="e.g. B.Sc, B.E, MCA" /></label>
        <label className="label">Current year<select name="current_year" className="input"><option value="">Select</option>{["1st year", "2nd year", "3rd year", "4th year", "PG 1st year", "PG 2nd year", "Graduated", "Working professional"].map((y) => <option key={y}>{y}</option>)}</select></label>
        <label className="label">Internship domain *
          <select name="domain" required value={domain} onChange={(e) => setDomain(e.target.value)} className="input"><option value="">Select a domain</option>{internships.map((i) => <option key={i.slug}>{i.title}</option>)}</select>{err("domain")}
        </label>
        <label className="label">Preferred mode<select name="mode" className="input">{internshipModes.map((m) => <option key={m}>{m}</option>)}</select></label>
        <label className="label">Duration preference<select name="duration" className="input">{internshipDurations.map((m) => <option key={m}>{m}</option>)}</select></label>
      </div>
      <label className="label">Resume (PDF, max 2 MB)<input name="resume" type="file" accept="application/pdf" className="input file:mr-3 file:rounded-md file:border-0 file:bg-madder file:px-3 file:py-1.5 file:text-white" />{err("resume")}</label>
      <label className="label">Additional information<textarea name="notes" rows={4} maxLength={1500} className="input" placeholder="Projects, skills, GitHub/LinkedIn links, availability" /></label>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <input type="hidden" name="started" value={started} />
      {state?.error && <p role="alert" className="rounded-lg border border-[#FF8A8A]/40 bg-[#FF8A8A]/10 px-3 py-2 text-sm text-[#FFB3B3]">{state.error}</p>}
      <Submit />
    </form>
  );
}

export function StatusCheck() {
  const [state, action] = useFormState(checkApplication, null as any);
  const colors: Record<string, string> = { Accepted: "text-[#4ADE80]", Rejected: "text-[#FF8A8A]", Shortlisted: "text-gold" };
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      <label className="label">Application ID<input name="code" required className="input font-mono uppercase" placeholder="KA2-26-XXXXXX" /></label>
      <label className="label">Email<input name="email" type="email" required className="input" /></label>
      <button className="btn-ghost">Check status</button>
      {state?.error && <p className="text-sm text-[#FFB3B3] sm:col-span-3">{state.error}</p>}
      {state?.app && <p className="text-sm sm:col-span-3">{state.app.domain}: <span className={`font-semibold ${colors[state.app.status] ?? "text-cyan"}`}>{state.app.status}</span></p>}
    </form>
  );
}
