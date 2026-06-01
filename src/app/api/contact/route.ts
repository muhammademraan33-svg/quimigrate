import { NextResponse } from "next/server";

/**
 * Contact / law-firm intake endpoint.
 *
 * Out of the box this simply validates the payload and returns success, so the
 * site works with zero configuration. To deliver leads somewhere real, pick ONE
 * of the options below (see README → "Connect the contact form"):
 *
 *   1. Email via Resend  — set RESEND_API_KEY + LEADS_TO_EMAIL env vars.
 *   2. Any CRM / webhook — set LEADS_WEBHOOK_URL (HubSpot, Zapier, Make, etc.).
 *
 * Whichever you configure is used automatically. If none are set, the lead is
 * logged to the server console and still returns success to the visitor.
 */

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  firmSize?: string;
  caseload?: string;
  message?: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: Payload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, phone, firmSize, caseload } = data;
  if (!name || !email || !phone || !firmSize || !caseload || !emailRe.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 422 },
    );
  }

  try {
    // ── Option 2: forward to any CRM / automation webhook ──
    if (process.env.LEADS_WEBHOOK_URL) {
      await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "quimigrate.ai", ...data }),
      });
    }

    // ── Option 1: email the lead via Resend ──
    if (process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.LEADS_FROM_EMAIL ?? "Quimigrate.AI <onboarding@resend.dev>",
          to: process.env.LEADS_TO_EMAIL,
          reply_to: email,
          subject: `New firm intake: ${name} (${firmSize})`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Firm size: ${firmSize}`,
            `Expected monthly caseload: ${caseload}`,
            `Message: ${data.message ?? "—"}`,
          ].join("\n"),
        }),
      });
    }

    if (!process.env.LEADS_WEBHOOK_URL && !process.env.RESEND_API_KEY) {
      console.info("[contact] New lead (no delivery configured):", data);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Delivery failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please email us directly." },
      { status: 500 },
    );
  }
}
