import "server-only";
import crypto from "node:crypto";
import { Resend } from "resend";
import { SITE_URL } from "./env";
import { INTENT_LABEL, type LeadInput } from "./leads";
import type { SiteSettings } from "./types";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function leadRows(l: LeadInput): [string, string][] {
  return (
    [
      ["Intent", INTENT_LABEL[l.intent]],
      ["Name", l.name],
      ["Phone", l.phone],
      ["Email", l.email],
      ["Property", l.listing_slug ? `${SITE_URL}/properties/${l.listing_slug}` : null],
      ["Type", l.property_type],
      ["Area", l.area],
      ["Budget", l.budget],
      ["Timeline", l.timeline],
      ["Country", l.country],
      ["Prefers", [l.preferred_contact, l.preferred_time].filter(Boolean).join(", ") || null],
      ["Message", l.message],
      ["Source", [l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ") || l.referrer],
      ["Landing page", l.landing_page],
    ] as [string, string | null][]
  ).filter((r): r is [string, string] => Boolean(r[1]));
}

/** Instant email to the team + acknowledgement to the lead. No-op without RESEND_API_KEY. */
export async function sendLeadEmails(l: LeadInput, s: SiteSettings) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { skipped: true };
  const resend = new Resend(key);
  const from = process.env.LEAD_EMAIL_FROM || "Aurum Reality <leads@aurumreality.com>";
  const to = (process.env.LEAD_EMAIL_TO || s.email).split(",").map((x) => x.trim());
  const wa = `https://wa.me/${l.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${l.name.split(" ")[0]}, this is ${s.founder_name} from Aurum Reality. Thank you for your enquiry.`)}`;

  const rows = leadRows(l)
    .map(([k, v]) => `<tr><td style="padding:8px 12px;color:#7a6a5c;font-size:12px;text-transform:uppercase;letter-spacing:.12em;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 12px;font-size:15px;color:#2a1d17">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const html = `<div style="background:#f3ece0;padding:24px;font-family:Arial,sans-serif">
  <div style="max-width:560px;margin:auto;background:#faf6ee;border:1px solid #d8c69c">
    <div style="background:#6F0111;color:#f3ece0;padding:18px 20px;font-size:13px;letter-spacing:.2em;text-transform:uppercase">New lead · ${esc(INTENT_LABEL[l.intent])}</div>
    <table style="width:100%;border-collapse:collapse;margin:8px 0">${rows}</table>
    <div style="padding:16px 20px 24px">
      <a href="${wa}" style="display:inline-block;background:#6F0111;color:#f3ece0;padding:12px 18px;text-decoration:none;font-size:13px;letter-spacing:.1em;text-transform:uppercase;margin-right:8px">Reply on WhatsApp</a>
      <a href="tel:${esc(l.phone)}" style="display:inline-block;border:1px solid #b89a5a;color:#2a1d17;padding:11px 18px;text-decoration:none;font-size:13px;letter-spacing:.1em;text-transform:uppercase">Call</a>
    </div>
  </div></div>`;

  const jobs: Promise<unknown>[] = [
    resend.emails.send({
      from,
      to,
      replyTo: l.email ?? undefined,
      subject: `New ${INTENT_LABEL[l.intent].toLowerCase()} lead: ${l.name}${l.area ? ` (${l.area})` : ""}`,
      html,
    }),
  ];
  if (l.email) {
    jobs.push(
      resend.emails.send({
        from,
        to: l.email,
        replyTo: s.email,
        subject: "We've received your enquiry | Aurum Reality",
        html: `<div style="background:#f3ece0;padding:24px;font-family:Arial,sans-serif"><div style="max-width:560px;margin:auto;background:#faf6ee;border:1px solid #d8c69c;padding:28px;color:#2a1d17;font-size:15px;line-height:1.6">
<p style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#8a6d2f;margin:0 0 16px">Aurum Reality</p>
<p>Dear ${esc(l.name.split(" ")[0])},</p>
<p>Thank you for getting in touch. ${esc(s.founder_name)} will personally review your enquiry and contact you ${esc(s.response_time)}${l.preferred_contact ? ` by ${esc(l.preferred_contact.toLowerCase())}` : ""}.</p>
<p>If it's urgent, you can reach us on WhatsApp or call <a href="tel:${esc(s.phone.replace(/[^\d+]/g, ""))}" style="color:#6F0111">${esc(s.phone)}</a>.</p>
<p style="margin-top:24px">Warm regards,<br>${esc(s.founder_name)}<br><span style="color:#7a6a5c">${esc(s.founder_title)}, Aurum Reality</span></p>
</div></div>`,
      }),
    );
  }
  const res = await Promise.allSettled(jobs);
  res.forEach((r) => r.status === "rejected" && console.error("[lead email]", r.reason));
  return { skipped: false };
}

/** Appends a row to the leads Google Sheet using a service account. No-op without credentials. */
export async function appendLeadToSheet(l: LeadInput) {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const pk = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!email || !pk || !sheetId) return { skipped: true };

  const token = await googleAccessToken(email, pk);
  const range = encodeURIComponent(process.env.GOOGLE_SHEET_RANGE || "Leads!A1");
  const values = [[
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    INTENT_LABEL[l.intent], l.name, l.phone, l.email ?? "", l.listing_slug ? `${SITE_URL}/properties/${l.listing_slug}` : "",
    l.property_type ?? "", l.area ?? "", l.budget ?? "", l.timeline ?? "", l.country ?? "",
    l.preferred_contact ?? "", l.preferred_time ?? "", l.message ?? "",
    l.utm_source ?? "", l.utm_medium ?? "", l.utm_campaign ?? "", l.referrer ?? "", l.landing_page ?? "",
  ]];
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ values }) },
  );
  if (!res.ok) console.error("[lead sheet]", res.status, await res.text());
  return { skipped: false };
}

async function googleAccessToken(clientEmail: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = crypto.createSign("RSA-SHA256").update(unsigned).sign(privateKey).toString("base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` }),
  });
  if (!res.ok) throw new Error(`Google token error ${res.status}`);
  return ((await res.json()) as { access_token: string }).access_token;
}
