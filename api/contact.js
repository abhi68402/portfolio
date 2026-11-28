// Vercel serverless function: POST /api/contact
// Sends the portfolio contact form to the owner's inbox through Resend.
// Env vars (set in Vercel, never in code):
//   RESEND_API_KEY    API key from resend.com
//   CONTACT_TO_EMAIL  where messages are delivered
//   CONTACT_FROM      optional sender, default "Portfolio <onboarding@resend.dev>"
// If either required var is missing it answers 503 and the site falls back to mailto.

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) return res.status(503).json({ error: "not_configured" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body && typeof body === "object" ? body : {};

  // Honeypot: bots fill the hidden field. Pretend success and drop it.
  if (typeof body.website === "string" && body.website.trim()) return res.status(200).json({ ok: true });

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || !message || !EMAIL_RE.test(email)) return res.status(400).json({ error: "invalid" });
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return res.status(400).json({ error: "too_long" });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Portfolio: message from ${name.replace(/[\r\n]+/g, " ")}`,
        text: `${message}\n\n— ${name} <${email}>`,
        html: `<p style="white-space:pre-wrap">${esc(message)}</p><p>— ${esc(name)} &lt;${esc(email)}&gt;</p>`,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: "send_failed" });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "send_failed" });
  }
}
