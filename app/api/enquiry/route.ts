import { mailReady } from "@/lib/mail";
import { email } from "@/lib/content";
import nodemailer from "nodemailer";
const history = new Map<string, number[]>();
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ sent: false }, { status });
  if (!mailReady()) return fail(503);
  if (
    req.headers.get("sec-fetch-site") === "cross-site" ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return fail(403);
  if (Number(req.headers.get("content-length")) > 12000) return fail(413);
  const v = await req.json().catch(() => null);
  const keys = [
    "customer",
    "phone",
    "email",
    "subject",
    "location",
    "service",
    "type",
    "area",
    "message",
  ];
  if (
    !v ||
    v.website ||
    keys.some(
      (k) =>
        typeof v[k] !== "string" || v[k].length > (k === "message" ? 700 : 120),
    ) ||
    !v.customer.trim() ||
    !v.location.trim() ||
    !/^\+?[0-9 ]{7,19}$/.test(v.phone) ||
    v.phone.replace(/\D/g, "").length < 7
  )
    return fail(400);
  const now = Date.now();
  for (const [k, t] of history)
    if (t[t.length - 1] < now - 600000) history.delete(k);
  const id =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "local";
  const recent = (history.get(id) || []).filter((t) => now - t < 600000);
  if (recent.length >= 5) return fail(429);
  history.set(id, [...recent, now]);
  const port = Number(process.env.SMTP_PORT || 465);
  const client = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: true,
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 10000,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  try {
    const result = await client.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.ENQUIRY_TO || email,
      subject: "New website consultation request",
      text: keys.map((k) => k + " — " + v[k].trim()).join("\n"),
    });
    return result.accepted.length ? Response.json({ sent: true }) : fail(502);
  } catch {
    return fail(502);
  }
}
