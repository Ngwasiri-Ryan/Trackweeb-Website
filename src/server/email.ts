export type EmailResult = { sent: boolean; error?: string };

export type ContactInquiryInput = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  origin: string;
  destination: string;
  details: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

import { serverBrand } from "./brand";

export async function sendResendEmail(params: {
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, error: "RESEND_API_KEY is not configured" };
  }

  const { fromEmail: from } = serverBrand();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: params.to,
        subject: params.subject,
        html: params.html,
        reply_to: params.replyTo,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      return { sent: false, error: `Resend error ${res.status}: ${body}` };
    }

    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : "Send failed" };
  }
}

function buildSupportInquiryMail(input: ContactInquiryInput) {
  const { name, supportEmail } = serverBrand();
  return {
    to: [supportEmail],
    subject: `Quote request — ${input.origin} → ${input.destination}`,
    replyTo: input.email,
    html: `
      <div style="font-family: system-ui, sans-serif; max-width: 620px; margin: 0 auto; color: #1a1a2e;">
        <h2 style="margin: 0 0 16px;">New quote request</h2>
        <p style="color: #555; margin: 0 0 24px;">Submitted via the ${escapeHtml(name)} contact form.</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #666; width: 140px;">Name</td><td style="padding: 8px 0;"><strong>${escapeHtml(input.name)}</strong></td></tr>
          ${input.company ? `<tr><td style="padding: 8px 0; color: #666;">Company</td><td style="padding: 8px 0;">${escapeHtml(input.company)}</td></tr>` : ""}
          <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(input.email)}">${escapeHtml(input.email)}</a></td></tr>
          ${input.phone ? `<tr><td style="padding: 8px 0; color: #666;">Phone</td><td style="padding: 8px 0;">${escapeHtml(input.phone)}</td></tr>` : ""}
          <tr><td style="padding: 8px 0; color: #666;">Origin</td><td style="padding: 8px 0;">${escapeHtml(input.origin)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Destination</td><td style="padding: 8px 0;">${escapeHtml(input.destination)}</td></tr>
        </table>
        <h3 style="margin: 24px 0 8px; font-size: 15px;">Shipment details</h3>
        <pre style="white-space: pre-wrap; background: #f4f4f5; padding: 16px; border-radius: 8px; font-size: 13px; line-height: 1.5;">${escapeHtml(input.details)}</pre>
      </div>
    `,
  };
}

function buildCustomerConfirmationMail(input: ContactInquiryInput) {
  const { name } = serverBrand();
  return {
    to: [input.email],
    subject: `We received your ${name} quote request`,
    html: `
      <div style="font-family: system-ui, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a2e;">
        <h2 style="margin: 0 0 12px;">Thanks, ${escapeHtml(input.name)}</h2>
        <p>We received your freight quote request for <strong>${escapeHtml(input.origin)} → ${escapeHtml(input.destination)}</strong>.</p>
        <p>A member of the ${escapeHtml(name)} team will reply within one business day.</p>
      </div>
    `,
  };
}

export async function sendContactInquiryEmails(input: ContactInquiryInput): Promise<EmailResult> {
  const support = await sendResendEmail(buildSupportInquiryMail(input));
  if (!support.sent) return support;

  const confirmation = await sendResendEmail(buildCustomerConfirmationMail(input));
  if (!confirmation.sent) {
    console.warn(`[${serverBrand().name}] Customer confirmation email failed:`, confirmation.error);
  }

  return { sent: true };
}
