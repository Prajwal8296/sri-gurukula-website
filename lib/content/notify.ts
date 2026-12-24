import type { Enquiry } from "./enquiries";

/**
 * Optional email notification for new enquiries via Resend.
 * Enabled only when RESEND_API_KEY and ENQUIRY_NOTIFY_TO are set.
 * Failures are swallowed: a broken mailer must never block an enquiry.
 */
export async function notifyNewEnquiry(enquiry: Enquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_NOTIFY_TO;
  if (!apiKey || !to) return;

  const from = process.env.ENQUIRY_FROM || "Sri Gurukula Website <onboarding@resend.dev>";
  const text = [
    `New website enquiry (Ref ${enquiry.reference})`,
    ``,
    `Parent: ${enquiry.parent}`,
    `Student: ${enquiry.student} (Class ${enquiry.grade})`,
    `Mode: ${enquiry.mode}`,
    `Phone: ${enquiry.phone}`,
    enquiry.email ? `Email: ${enquiry.email}` : null,
    ``,
    enquiry.message || "(no message)",
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New admission enquiry ${enquiry.reference} — ${enquiry.student} (Class ${enquiry.grade})`,
        text,
      }),
    });
  } catch {
    // notification is best-effort only
  }
}
