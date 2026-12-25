// Cloudflare Worker "notify-hub-site" on notifyhub.shaarhq.com.
//  - POST /details : stores the contact form in D1 and emails an alert. Two pages use it:
//                    shaarhq.com/notify-hub/ and, with about=wish, the home page shaarhq.com
//  - anything else : redirects to the page
// Bindings: DB (D1), MAIL (send_email, locked to one address), LIMIT (rate limit), ALERT_TO (text)
import { EmailMessage } from "cloudflare:email";

const PAGE = "https://shaarhq.com/notify-hub/";
const HOME = "https://shaarhq.com/";
const ORIGINS = new Set(["https://shaarhq.com", "https://www.shaarhq.com"]);
const FROM = "notifyhub@shaarhq.com";
const MAX_BODY = 20_000;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== "/details") return Response.redirect(PAGE, 302);

    const origin = request.headers.get("Origin") ?? "";
    if (!ORIGINS.has(origin)) return new Response("Forbidden", { status: 403 });
    const headers = { "Access-Control-Allow-Origin": origin, Vary: "Origin" };
    const wantsJson = (request.headers.get("Accept") ?? "").includes("application/json");
    let isWish = false;
    const reply = (status, error) =>
      wantsJson
        ? Response.json(error ? { error } : { ok: true }, { status, headers })
        : error
          ? new Response(error, { status, headers })
          : Response.redirect((isWish ? HOME : PAGE) + "#thanks", 303);

    if (request.method !== "POST") return reply(405, "Use the form on the page.");
    const size = Number(request.headers.get("Content-Length"));
    if (!size || size > MAX_BODY) return reply(413, "That message is too long.");

    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    if (!(await env.LIMIT.limit({ key: ip })).success) {
      return reply(429, "Too many tries. Please wait a minute and send it again.");
    }

    let form;
    try {
      form = await request.formData();
    } catch {
      return reply(400, "The form could not be read.");
    }
    const field = (name) => {
      const value = form.get(name);
      return typeof value === "string" ? value.trim() : "";
    };
    isWish = field("about") === "wish";
    if (field("website")) return reply(200); // hidden field: only bots fill it

    const lead = { name: field("name"), email: field("email"), phone: field("phone"), message: field("message"), about: isWish ? "wish" : "notify-hub" };
    if (!lead.name || lead.name.length > 100) return reply(400, "Please enter your name.");
    if (lead.email.length > 200 || !/^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"()]+$/.test(lead.email)) {
      return reply(400, "Please enter a valid email address.");
    }
    if (lead.phone.length > 40) return reply(400, "That phone number is too long.");
    if (lead.message.length > 2000) return reply(400, "Please keep the message under 2,000 characters.");

    try {
      await env.DB.prepare("INSERT INTO leads (name, email, phone, message, about) VALUES (?, ?, ?, ?, ?)")
        .bind(lead.name, lead.email, lead.phone || null, lead.message || null, lead.about)
        .run();
    } catch (e) {
      console.error(JSON.stringify({ event: "lead_store_failed", error: String(e) }));
      return reply(500, "Something went wrong. Please try again in a few minutes.");
    }
    ctx.waitUntil(alert(env, lead));
    return reply(200);
  },
};

async function alert(env, lead) {
  const isWish = lead.about === "wish";
  const text = [
    isWish ? "Someone made a wish on shaarhq.com." : "Someone asked for more details about Notify Hub.",
    "",
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "not given"}`,
    "",
    (isWish ? "I wish I had " : "") + (lead.message || "(no message)"),
    "",
    "Reply to this email to answer them.",
  ].join("\r\n");
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  const replyTo = /^[\x21-\x7e]+$/.test(lead.email) ? [`Reply-To: <${lead.email}>`] : [];
  const raw = [
    `From: "${isWish ? "shaarhq.com" : "Notify Hub"}" <${FROM}>`,
    `To: <${env.ALERT_TO}>`,
    ...replyTo,
    isWish ? "Subject: New wish from shaarhq.com" : "Subject: New Notify Hub inquiry",
    `Message-ID: <${crypto.randomUUID()}@shaarhq.com>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    btoa(binary).replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");
  try {
    await env.MAIL.send(new EmailMessage(FROM, env.ALERT_TO, raw));
  } catch (e) {
    // The lead is already stored, so only the alert is lost.
    console.error(JSON.stringify({ event: "lead_alert_failed", error: String(e) }));
  }
}
