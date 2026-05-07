import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export interface InquiryPayload {
  category: string;
  customCategory: string;
  platform: string[];
  description: string;
  budget: string;
  email: string;
  whatsapp: string;
  instagram: string;
  name: string;
}

function buildEmailHTML(data: InquiryPayload): string {
  const platform = data.platform.join(", ") || "-";
  const category =
    data.category === "other" ? data.customCategory : data.category;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #06060f; color: #e8e0ff; margin: 0; padding: 0; }
    .wrapper { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .header { background: linear-gradient(135deg, #7c3aed, #22d3ee); border-radius: 16px 16px 0 0; padding: 32px; text-align: center; }
    .header h1 { color: #fff; font-size: 1.5rem; margin: 0; }
    .header p { color: rgba(255,255,255,0.7); font-size: 0.85rem; margin: 8px 0 0; }
    .body { background: #0e0e1f; border: 1px solid rgba(139,92,246,0.15); border-top: 0; border-radius: 0 0 16px 16px; padding: 32px; }
    .field { margin-bottom: 20px; padding: 16px; background: rgba(139,92,246,0.05); border: 1px solid rgba(139,92,246,0.1); border-radius: 10px; }
    .label { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #a78bfa; margin-bottom: 6px; }
    .value { color: #e8e0ff; font-size: 0.95rem; line-height: 1.6; white-space: pre-wrap; }
    .divider { height: 1px; background: rgba(139,92,246,0.1); margin: 24px 0; }
    .footer { text-align: center; color: rgba(139,92,246,0.4); font-size: 0.75rem; margin-top: 24px; }
    .badge { display: inline-block; padding: 4px 12px; background: rgba(16,185,129,0.15); border: 1px solid rgba(16,185,129,0.25); border-radius: 99px; color: #34d399; font-size: 0.75rem; font-weight: 600; margin-top: 4px; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1>🚀 New Project Inquiry</h1>
      <p>Someone wants to build something with you!</p>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">From</div>
        <div class="value">${data.name || "Anonymous"}</div>
      </div>
      <div class="field">
        <div class="label">Project Category</div>
        <div class="value">${category}</div>
      </div>
      <div class="field">
        <div class="label">Platform</div>
        <div class="value">${platform}</div>
      </div>
      ${
        data.budget
          ? `<div class="field"><div class="label">Budget Range</div><div class="value">${data.budget}</div></div>`
          : ""
      }
      <div class="field">
        <div class="label">Project Description</div>
        <div class="value">${data.description}</div>
      </div>
      <div class="divider"></div>
      <div class="field">
        <div class="label">Contact — Email</div>
        <div class="value">${data.email || "-"}</div>
      </div>
      <div class="field">
        <div class="label">Contact — WhatsApp</div>
        <div class="value">${data.whatsapp || "-"}</div>
      </div>
      <div class="field">
        <div class="label">Contact — Instagram</div>
        <div class="value">${data.instagram ? "@" + data.instagram : "-"}</div>
      </div>
      <div style="text-align:center; margin-top: 24px;">
        <div class="badge">✓ Reply within 24 hours</div>
      </div>
    </div>
    <div class="footer">
      Sent via tr.codes · Portfolio Contact Form
    </div>
  </div>
</body>
</html>
  `.trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } =
      process.env;

    if (!SMTP_FROM || !SMTP_PASS) {
      // Dev mode: just log and pretend success
      console.log("[HIRE ME] Email env not configured. Payload:", body);
      return NextResponse.json({ ok: true, dev: true });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const category =
      body.category === "other" ? body.customCategory : body.category;
    const subject = `[tr.codes] New Inquiry: ${category} — ${body.platform.join(
      "/"
    )}`;

    await transporter.sendMail({
      from: SMTP_FROM,
      to: SMTP_USER,
      replyTo: body.email || undefined,
      subject,
      html: buildEmailHTML(body),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[HIRE ME] sendMail error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to send email" },
      { status: 500 }
    );
  }
}
