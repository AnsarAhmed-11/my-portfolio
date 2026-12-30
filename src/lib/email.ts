import { Resend } from "resend";
import { SITE_CONFIG } from "@/lib/site-config";
import type { EnquiryInput } from "@/lib/validation";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export interface EmailSendResult {
  sent: boolean;
  id?: string;
  reason?: string;
}

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim());
}

export function getNotificationRecipient(): string {
  return (
    process.env.CONTACT_NOTIFICATION_EMAIL?.trim() ||
    "ahmeddevelopers01@gmail.com"
  );
}

export async function sendEnquiryNotification(
  enquiry: EnquiryInput & { id: string }
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY is not configured." };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Ahmed Developers <onboarding@resend.dev>";
  const to = getNotificationRecipient();
  const adminUrl = `${SITE_CONFIG.url}/admin`;

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(enquiry.name);
  const safeEmail = escapeHtml(enquiry.email);
  const safePhone = escapeHtml(enquiry.phone || "Not provided");
  const safeBusiness = escapeHtml(enquiry.businessName || "Not provided");
  const safeService = escapeHtml(enquiry.service);
  const safeBudget = escapeHtml(enquiry.budget || "Not specified");
  const safeSource = escapeHtml(enquiry.source || "homepage_contact");
  const safeMessage = escapeHtml(enquiry.message).replaceAll("\n", "<br />");
  const safeId = escapeHtml(enquiry.id);

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#0b0b0c;color:#f3efe8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <div style="max-width:600px;margin:0 auto;border:1px solid #272522;background:#151517;border-radius:10px;overflow:hidden;">
      <div style="padding:20px 24px;border-bottom:1px solid #272522;background:#111113;">
        <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#d4af6a;">Ahmed Developers — New Enquiry</p>
        <h1 style="margin:8px 0 0;font-size:20px;font-weight:600;color:#f3efe8;">${safeService}</h1>
      </div>
      <div style="padding:24px;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:6px 0;color:#9a948a;width:140px;">Name</td><td style="padding:6px 0;color:#f3efe8;font-weight:600;">${safeName}</td></tr>
          <tr><td style="padding:6px 0;color:#9a948a;">Email</td><td style="padding:6px 0;color:#e7cca0;">${safeEmail}</td></tr>
          <tr><td style="padding:6px 0;color:#9a948a;">Phone / WhatsApp</td><td style="padding:6px 0;color:#f3efe8;">${safePhone}</td></tr>
          <tr><td style="padding:6px 0;color:#9a948a;">Business</td><td style="padding:6px 0;color:#f3efe8;">${safeBusiness}</td></tr>
          <tr><td style="padding:6px 0;color:#9a948a;">Budget</td><td style="padding:6px 0;color:#f3efe8;">${safeBudget}</td></tr>
          <tr><td style="padding:6px 0;color:#9a948a;">Source</td><td style="padding:6px 0;color:#9a948a;">${safeSource}</td></tr>
        </table>
        <div style="margin-top:20px;padding:16px;border:1px solid #272522;background:#111113;border-radius:8px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#d4af6a;">Project Requirements</p>
          <p style="margin:0;color:#cbc5ba;">${safeMessage}</p>
        </div>
        <div style="margin-top:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <p style="margin:0;font-size:11px;color:#7a7368;">Reference ID: ${safeId}</p>
          <a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:8px 14px;background:#d4af6a;color:#0f0e0b;text-decoration:none;font-size:12px;font-weight:600;border-radius:6px;">View in Admin Dashboard</a>
        </div>
      </div>
    </div>
  </body>
</html>`.trim();

  const text = [
    `New Website Enquiry — Ahmed Developers`,
    `Service: ${enquiry.service}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone / WhatsApp: ${enquiry.phone || "Not provided"}`,
    `Business: ${enquiry.businessName || "Not provided"}`,
    `Budget: ${enquiry.budget || "Not specified"}`,
    `Source: ${enquiry.source || "homepage_contact"}`,
    ``,
    `Project Requirements:`,
    enquiry.message,
    ``,
    `Reference ID: ${enquiry.id}`,
    `Admin Dashboard: ${adminUrl}`,
  ].join("\n");

  try {
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: enquiry.email,
      subject: `New Enquiry: ${enquiry.service} — ${enquiry.name}`,
      html,
      text,
    });

    if (error || !data?.id) {
      console.error("[sendEnquiryNotification] Resend rejected email:", error);
      return {
        sent: false,
        reason: error?.message || "Email service did not confirm delivery.",
      };
    }

    return { sent: true, id: data.id };
  } catch (error) {
    console.error("[sendEnquiryNotification] Unexpected error:", error);
    return { sent: false, reason: "Email delivery request failed." };
  }
}
