import type { ContactFormValues } from "@/components/modules/contact/contact-form-state";
import { contactContent } from "@/content/portfolio-data";

// Email clients ignore CSS variables, classes and <style> blocks in many cases, so the email uses
// inline styles with the light-theme colors from globals.css written out.
const COLORS = {
  page: "#f7f8fb",
  card: "#ffffff",
  text: "#12131a",
  muted: "#5c5f6b",
  border: "#e4e6ee",
  accent: "#6d5aef",
  accentSoft: "#f3f1fe",
  onAccent: "#ffffff",
} as const;
const FONT_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
// Times in the email are shown in my local time zone.
const TIME_ZONE = "Asia/Kathmandu";
// Inbox preview text after the subject line.
const PREVIEW_LENGTH = 120;

const RECEIVED_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: TIME_ZONE,
  timeZoneName: "short",
});

export type ContactEmail = { from: string; subject: string; html: string; text: string };

/** Email header values must stay on one line. */
export function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** A From header like `"Jane Doe via Portfolio" <address>`, with characters that would break it removed. */
function formatFrom(name: string, address: string): string {
  const displayName = singleLine(`${name} ${contactContent.notification.senderSuffix}`).replace(
    /["\\<>]/g,
    "",
  );
  return `"${displayName}" <${address}>`;
}

function detailRow(label: string, valueHtml: string): string {
  return `<tr>
  <td style="padding:10px 16px 10px 0;width:120px;vertical-align:top;border-bottom:1px solid ${COLORS.border};color:${COLORS.muted};font-size:13px;">${escapeHtml(label)}</td>
  <td style="padding:10px 0;vertical-align:top;border-bottom:1px solid ${COLORS.border};color:${COLORS.text};font-size:14px;">${valueHtml}</td>
</tr>`;
}

/** Builds the notification email I receive for one contact form submission. */
export function buildContactEmail(
  values: ContactFormValues,
  fromAddress: string,
  receivedAt: Date,
): ContactEmail {
  const { fields, notification } = contactContent;
  const received = RECEIVED_FORMAT.format(receivedAt);
  const subjectText = values.subject || notification.noSubject;

  const subject = singleLine(
    values.subject
      ? `${notification.subjectPrefix} ${values.name}: ${values.subject}`
      : `${notification.subjectPrefix} ${values.name}`,
  );
  const heading = `${notification.headingPrefix} ${values.name}`;
  const replyHref = `mailto:${values.email}?subject=${encodeURIComponent(`Re: ${subjectText}`)}`;
  const preview = singleLine(values.message).slice(0, PREVIEW_LENGTH);
  const messageHtml = escapeHtml(values.message).replace(/\r?\n/g, "<br>");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${COLORS.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COLORS.page};">
<tr>
<td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:${COLORS.card};border:1px solid ${COLORS.border};border-radius:12px;overflow:hidden;font-family:${FONT_STACK};">
<tr><td style="height:4px;background:${COLORS.accent};font-size:0;line-height:0;">&nbsp;</td></tr>
<tr>
<td style="padding:32px 32px 8px;">
<p style="margin:0 0 8px;color:${COLORS.accent};font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;">${escapeHtml(notification.eyebrow)}</p>
<h1 style="margin:0 0 8px;color:${COLORS.text};font-size:22px;line-height:1.3;font-weight:600;">${escapeHtml(heading)}</h1>
<p style="margin:0;color:${COLORS.muted};font-size:14px;line-height:1.6;">${escapeHtml(notification.intro)}</p>
</td>
</tr>
<tr>
<td style="padding:16px 32px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
${detailRow(fields.name.label, escapeHtml(values.name))}
${detailRow(fields.email.label, `<a href="mailto:${escapeHtml(values.email)}" style="color:${COLORS.accent};text-decoration:none;">${escapeHtml(values.email)}</a>`)}
${detailRow(fields.subject.label, escapeHtml(subjectText))}
${detailRow(notification.receivedLabel, escapeHtml(received))}
</table>
</td>
</tr>
<tr>
<td style="padding:24px 32px 0;">
<p style="margin:0 0 10px;color:${COLORS.muted};font-size:13px;">${escapeHtml(notification.messageLabel)}</p>
<div style="background:${COLORS.accentSoft};border-left:3px solid ${COLORS.accent};border-radius:8px;padding:16px 20px;color:${COLORS.text};font-size:15px;line-height:1.7;">${messageHtml}</div>
</td>
</tr>
<tr>
<td style="padding:28px 32px 32px;">
<a href="${escapeHtml(replyHref)}" style="display:inline-block;background:${COLORS.accent};color:${COLORS.onAccent};text-decoration:none;font-size:14px;font-weight:600;padding:12px 24px;border-radius:999px;">${escapeHtml(notification.replyButton)}</a>
</td>
</tr>
<tr>
<td style="padding:16px 32px;border-top:1px solid ${COLORS.border};background:${COLORS.page};color:${COLORS.muted};font-size:12px;line-height:1.6;">${escapeHtml(notification.footer)}</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>`;

  const text = [
    heading,
    "",
    `${fields.name.label}: ${values.name}`,
    `${fields.email.label}: ${values.email}`,
    `${fields.subject.label}: ${subjectText}`,
    `${notification.receivedLabel}: ${received}`,
    "",
    `${notification.messageLabel}:`,
    values.message,
    "",
    "---",
    notification.footer,
  ].join("\n");

  return { from: formatFrom(values.name, fromAddress), subject, html, text };
}
