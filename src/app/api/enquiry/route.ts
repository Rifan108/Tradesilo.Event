import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import nodemailer from "nodemailer";
import { enquirySchema, type EnquiryPayload } from "@/lib/validation";
import { BRAND } from "@/data/brand";

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  createdAt: string;
  deliveryChannel: "resend" | "smtp" | "webhook" | "backend-ledger";
  emailDispatched: boolean;
}

function buildReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `TRD-${datePart}-${randomPart}`;
}

function formatPlainText(refId: string, data: EnquiryPayload): string {
  return [
    `New Event Enquiry — ${BRAND.name}`,
    `Reference ID: ${refId}`,
    `----------------------------------------`,
    `Full Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Event Type: ${data.eventType}`,
    `Event Date: ${data.eventDate}`,
    `Event Location: ${data.eventLocation}`,
    `Services Required: ${data.servicesRequired.join(", ")}`,
    `Additional Requirements: ${data.additionalRequirements || "None specified"}`,
  ].join("\n");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatHtmlEmail(refId: string, data: EnquiryPayload): string {
  const rows = [
    ["Reference ID", refId],
    ["Full Name", data.fullName],
    ["Phone / WhatsApp", data.phone],
    ["Email Address", data.email],
    ["Event Type", data.eventType],
    ["Event Date", data.eventDate],
    ["Event Location", data.eventLocation],
    ["Services Required", data.servicesRequired.join(", ")],
    ["Additional Notes", data.additionalRequirements || "None specified"],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #262626;color:#F5D99B;font-weight:600;width:180px;">${escapeHtml(k)}</td><td style="padding:10px 14px;border-bottom:1px solid #262626;color:#FFF7E9;">${escapeHtml(v)}</td></tr>`
    )
    .join("");

  return `
    <div style="background:#080808;color:#FFF7E9;padding:32px;font-family:Arial,sans-serif;">
      <div style="max-width:640px;margin:0 auto;border:1px solid #EFAF32;border-radius:12px;overflow:hidden;background:#111111;">
        <div style="padding:24px 28px;border-bottom:1px solid #EFAF32;">
          <div style="font-size:12px;letter-spacing:3px;color:#EFAF32;text-transform:uppercase;">Tradesilo Event Planners</div>
          <h1 style="margin:8px 0 0;font-size:22px;color:#FFF7E9;">New Event Booking Enquiry</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
      </div>
    </div>
  `;
}

async function persistEnquiry(entry: StoredEnquiry): Promise<void> {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "enquiries.json");
  await fs.mkdir(dataDir, { recursive: true });

  let existing: StoredEnquiry[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  existing.unshift(entry);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
}

async function dispatchEmailIfConfigured(
  refId: string,
  data: EnquiryPayload
): Promise<{
  emailDispatched: boolean;
  channel: StoredEnquiry["deliveryChannel"];
}> {
  const toEmail = process.env.ENQUIRY_TO_EMAIL || BRAND.email;
  const subject = `[Tradesilo Enquiry ${refId}] ${data.eventType} — ${data.fullName}`;
  const text = formatPlainText(refId, data);
  const html = formatHtmlEmail(refId, data);

  if (process.env.RESEND_API_KEY) {
    const fromEmail =
      process.env.ENQUIRY_FROM_EMAIL || "Tradesilo Events <onboarding@resend.dev>";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Resend API error (${res.status}): ${errBody}`);
    }
    return { emailDispatched: true, channel: "resend" };
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const port = Number(process.env.SMTP_PORT || "465");
    const secure = process.env.SMTP_SECURE !== "false" && port === 465;
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.ENQUIRY_FROM_EMAIL || process.env.SMTP_USER,
      to: toEmail,
      replyTo: data.email,
      subject,
      text,
      html,
    });
    return { emailDispatched: true, channel: "smtp" };
  }

  if (process.env.ENQUIRY_WEBHOOK_URL) {
    const hookRes = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ referenceId: refId, ...data }),
    });
    if (!hookRes.ok) {
      throw new Error(`Webhook error (${hookRes.status})`);
    }
    return { emailDispatched: true, channel: "webhook" };
  }

  return { emailDispatched: false, channel: "backend-ledger" };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields before submitting.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceId = buildReferenceId();

  try {
    const delivery = await dispatchEmailIfConfigured(referenceId, data);

    const record: StoredEnquiry = {
      ...data,
      referenceId,
      createdAt: new Date().toISOString(),
      deliveryChannel: delivery.channel,
      emailDispatched: delivery.emailDispatched,
    };

    await persistEnquiry(record);

    const whatsappSummary = [
      `Hello Tradesilo! New Event Enquiry (${referenceId})`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Event: ${data.eventType}`,
      `Date: ${data.eventDate}`,
      `Location: ${data.eventLocation}`,
      `Services: ${data.servicesRequired.join(", ")}`,
      data.additionalRequirements
        ? `Notes: ${data.additionalRequirements}`
        : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappHref = `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(whatsappSummary)}`;
    const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(`[Enquiry ${referenceId}] ${data.eventType} - ${data.fullName}`)}&body=${encodeURIComponent(whatsappSummary)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        emailDispatched: delivery.emailDispatched,
        channel: delivery.channel,
        whatsappHref,
        mailtoHref,
        message: delivery.emailDispatched
          ? `Thank you, ${data.fullName}. Your enquiry (${referenceId}) has been sent directly to Tradesilo Event Planners.`
          : `Your enquiry (${referenceId}) has been recorded on our booking server. Automated SMTP/Resend email delivery is not configured in environment variables yet—use the direct WhatsApp or Email dispatch button below for instant delivery to our planners.`,
      },
      { status: 201 }
    );
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Failed to dispatch enquiry.";
    return NextResponse.json(
      {
        ok: false,
        message: `We could not deliver your enquiry through the mail service (${errorMessage}). Please contact us directly via WhatsApp or phone.`,
      },
      { status: 502 }
    );
  }
}
