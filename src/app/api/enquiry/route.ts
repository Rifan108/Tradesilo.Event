import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import nodemailer from "nodemailer";
import {
  buildEnquiryDispatchLinks,
  enquirySchema,
  type EnquiryPayload,
} from "@/lib/validation";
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
    `Email: ${data.email || "Not provided"}`,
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
    ["Email Address", data.email || "Not provided"],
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

function getEnquiryStorePaths(): string[] {
  const tmpFile = path.join(os.tmpdir(), "tradesilo-enquiries.json");
  const isServerless = Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.NETLIFY
  );
  if (isServerless) {
    return [tmpFile];
  }
  return [path.join(process.cwd(), "data", "enquiries.json"), tmpFile];
}

async function persistEnquiry(entry: StoredEnquiry): Promise<void> {
  // Best-effort persistence: try local ledger first, then writable tmpdir on serverless hosts.
  for (const filePath of getEnquiryStorePaths()) {
    try {
      await fs.mkdir(path.dirname(filePath), { recursive: true });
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
      return;
    } catch {
      // Try next writable storage location; never fail enquiry handling on read-only disks.
    }
  }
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
        ...(data.email ? { reply_to: data.email } : {}),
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
      ...(data.email ? { replyTo: data.email } : {}),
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
  const { whatsappHref, mailtoHref } = buildEnquiryDispatchLinks(
    data,
    referenceId
  );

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

    console.info(
      "[TRADESILO ENQUIRY]",
      JSON.stringify({
        referenceId,
        eventType: data.eventType,
        eventDate: data.eventDate,
        channel: delivery.channel,
        emailDispatched: delivery.emailDispatched,
      })
    );

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        emailDispatched: delivery.emailDispatched,
        channel: delivery.channel,
        whatsappHref,
        mailtoHref,
        message: delivery.emailDispatched
          ? `Thank you, ${data.fullName}! Your enquiry (${referenceId}) has been sent directly to Tradesilo Event Planners.`
          : `Thank you, ${data.fullName}! Your enquiry (${referenceId}) is ready. Tap "Send via WhatsApp Now" or "Open Email Draft" below to deliver all your event details straight to our planners.`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[TRADESILO ENQUIRY DISPATCH ERROR]", err);
    return NextResponse.json(
      {
        ok: false,
        referenceId,
        whatsappHref,
        mailtoHref,
        message:
          "Automated email delivery is temporarily unavailable. Please tap WhatsApp or Email below to send your completed enquiry immediately.",
      },
      { status: 502 }
    );
  }
}
