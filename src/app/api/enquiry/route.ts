import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const allowedServices = new Set([
  "Educational Documentation",
  "Property Management",
  "Banking & Financial Assistance",
  "NRI Loan Assistance",
  "Tax Filing & Taxation Assistance",
  "Immigration Documentation",
  "Shopping & International Shipping",
  "Legal Documentation",
  "Other",
]);
const methods = new Set(["WhatsApp", "Email", "Phone"]);

const read = (value: unknown, max: number): string | null =>
  typeof value === "string" && value.trim().length <= max ? value.trim() : null;
const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const message = (text: string, code: number) => NextResponse.json({ message: text }, { status: code });

export async function POST(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_ENQUIRY_FORM_ENABLED !== "true") {
    return message("Online enquiries are not yet enabled. Please contact us by WhatsApp or email.", 503);
  }
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== request.nextUrl.host) return message("Invalid request origin.", 403);
    } catch {
      return message("Invalid request origin.", 403);
    }
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return message("Use JSON to submit an enquiry.", 415);
  const size = Number(request.headers.get("content-length"));
  if (Number.isFinite(size) && size > 12_000) return message("Enquiry is too large.", 413);

  let data: Record<string, unknown>;
  try {
    // Limit request size even when clients omit Content-Length.
    const body = await request.text();
    if (body.length > 12_000) return message("Enquiry is too large.", 413);
    data = JSON.parse(body);
    if (!data || typeof data !== "object" || Array.isArray(data)) return message("Invalid enquiry.", 400);
  } catch {
    return message("Invalid enquiry.", 400);
  }

  // Honeypot: avoid creating an external email for automated form spam.
  if (typeof data.websiteUrl === "string" && data.websiteUrl.trim()) return NextResponse.json({ message: "Thank you for your enquiry." });

  const fullName=read(data.fullName,120), email=read(data.email,254), country=read(data.country,100);
  const phone=read(data.phone,30), service=read(data.service,100), details=read(data.message,3000);
  const preferredTime=read(data.preferredTime,120), contactMethod=read(data.contactMethod,30);
  if (!fullName || !email || !validEmail(email) || !country || !phone ||
      !/^[+\d\s()\-]{7,30}$/.test(phone) || !service || !allowedServices.has(service) ||
      !details || !contactMethod || !methods.has(contactMethod) || preferredTime===null) {
    return message("Please check your details and try again.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return message("Online enquiries are temporarily unavailable. Please contact us using WhatsApp or email.", 503);
  }

  const lines = [
    "New Eternal NRI Service enquiry", "",
    "Full Name: " + fullName,
    "Email: " + email,
    "Country of Residence: " + country,
    "Phone / WhatsApp: " + phone,
    "Service Required: " + service,
    "Preferred Time: " + (preferredTime || "Not specified"),
    "Preferred Contact Method: " + contactMethod,
    "",
    "Requirement:", details,
  ];
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New ENS enquiry: ${service}`,
        text: lines.join("\n"),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return message("We could not deliver your enquiry. Please contact us by WhatsApp or email.", 502);
    return NextResponse.json({ message: "Thank you for your enquiry." }, { status: 200 });
  } catch {
    return message("We could not deliver your enquiry. Please contact us by WhatsApp or email.", 502);
  }
}
