import "server-only";

/**
 * Instant admin alerts for enquiries, internship applications and issues.
 * Channels (each optional; configure in Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY + ADMIN_EMAIL        → email (resend.com, free tier)
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID → Telegram message to your phone
 * In-app bell notifications are added by supabase/008_admin_alerts.sql.
 * Never throws: a failed alert must not break the visitor's form submission.
 */
export async function notifyAdmin(subject: string, fields: Record<string, string | number>, path: string) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kongua2technologies.com";
  const link = `${site}${path}`;
  const rows = Object.entries(fields).filter(([, v]) => v !== "" && v != null);
  const text = `${subject}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nOpen: ${link}`;
  const esc = (v: unknown) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">
<h2 style="color:#1d4ed8;margin:0 0 12px">${esc(subject)}</h2>
<table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 10px;border:1px solid #e5e7eb;background:#f8fafc;font-weight:600;white-space:nowrap">${esc(k)}</td><td style="padding:6px 10px;border:1px solid #e5e7eb;white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table>
<p style="margin-top:16px"><a href="${esc(link)}" style="background:#2563eb;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Open in admin</a></p>
<p style="color:#64748b;font-size:12px">Kongu A2 Technologies · automatic alert</p></div>`;

  const jobs: Promise<unknown>[] = [];
  const key = process.env.RESEND_API_KEY, to = process.env.ADMIN_EMAIL || "abhisekmurugesan@gmail.com";
  if (key) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.ALERT_FROM || "Kongu A2 Alerts <onboarding@resend.dev>", to: to.split(",").map((x) => x.trim()), subject, html, text }),
    }));
  }
  const tg = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (tg && chat) {
    jobs.push(fetch(`https://api.telegram.org/bot${tg}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
    }));
  }
  const results = await Promise.allSettled(jobs.map((j) => Promise.race([j, new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 5000))])));
  results.forEach((r) => { if (r.status === "rejected") console.error("[notifyAdmin]", r.reason); });
}

/** Branded transactional email to a user (login alerts, lab completion). Silent no-op without RESEND_API_KEY. */
export async function sendUserEmail(to: string | null | undefined, subject: string, intro: string, fields: Record<string, string>, cta?: { label: string; path: string }, footer?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return;
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kongua2technologies.com";
  const esc = (v: unknown) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
  const rows = Object.entries(fields).filter(([, v]) => v);
  const html = `<div style="background:#0b1020;padding:24px;font-family:Arial,sans-serif"><div style="max-width:560px;margin:auto;background:#fff;border-radius:12px;overflow:hidden">
<div style="background:#1d4ed8;color:#fff;padding:18px 24px;font-size:18px;font-weight:700">KONGU A2 TECHNOLOGIES</div>
<div style="padding:24px"><h2 style="margin:0 0 10px;color:#0f172a">${esc(subject)}</h2><p style="color:#334155;line-height:1.5">${esc(intro)}</p>
<table style="border-collapse:collapse;width:100%;margin-top:12px">${rows.map(([k, v]) => `<tr><td style="padding:8px 10px;border:1px solid #e5e7eb;background:#f8fafc;font-weight:600">${esc(k)}</td><td style="padding:8px 10px;border:1px solid #e5e7eb">${esc(v)}</td></tr>`).join("")}</table>
${cta ? `<p style="margin-top:20px"><a href="${esc(site + cta.path)}" style="background:#2563eb;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600">${esc(cta.label)}</a></p>` : ""}
${footer ? `<p style="color:#b91c1c;font-size:13px;margin-top:16px">${esc(footer)}</p>` : ""}
<p style="color:#94a3b8;font-size:12px;margin-top:24px">Kongu A2 Technologies · Coimbatore · WhatsApp +91 95145 24599</p></div></div></div>`;
  try {
    await Promise.race([fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.ALERT_FROM || "Kongu A2 Technologies <onboarding@resend.dev>", to: [to], subject, html }),
    }), new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 5000))]);
  } catch (e) { console.error("[sendUserEmail]", e); }
}
