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
