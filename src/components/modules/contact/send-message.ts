"use server";

import { headers } from "next/headers";

import { buildContactEmail, singleLine } from "@/components/modules/contact/contact-email";
import {
  CONTACT_HONEYPOT_FIELD,
  CONTACT_MAX_LENGTH,
  EMPTY_CONTACT_VALUES,
} from "@/components/modules/contact/contact-form-state";
import type { ContactFormState, ContactFormValues } from "@/components/modules/contact/contact-form-state";
import { isContactSendAllowed } from "@/components/modules/contact/rate-limit";
import { contactContent } from "@/content/portfolio-data";
import type { ContactFieldName } from "@/types/content";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
// Resend's shared test sender. It works without a verified domain, but only delivers to the
// address the Resend account was created with. Set CONTACT_FROM_EMAIL (a bare address) once a
// domain is verified. The display name is added by buildContactEmail.
const DEFAULT_FROM = "onboarding@resend.dev";
const SEND_TIMEOUT_MS = 10_000;
const REQUIRED_FIELDS: ContactFieldName[] = ["name", "email", "message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function validate(values: ContactFormValues): ContactFormState["fieldErrors"] {
  const errors: ContactFormState["fieldErrors"] = {};
  for (const field of REQUIRED_FIELDS) {
    if (!values[field]) errors[field] = contactContent.fieldErrors.required;
  }
  if (values.email && !EMAIL_PATTERN.test(values.email)) {
    errors.email = contactContent.fieldErrors.invalidEmail;
  }
  for (const [field, max] of Object.entries(CONTACT_MAX_LENGTH)) {
    if (isContactField(field) && values[field].length > max) {
      errors[field] = contactContent.fieldErrors.tooLong;
    }
  }
  return errors;
}

/**
 * The visitor's IP address. On Vercel, x-forwarded-for is set by the platform (a client can't
 * spoof it), and its first entry is the client.
 */
async function readClientIp(): Promise<string> {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headerList.get("x-real-ip") || "unknown";
}

function isContactField(field: string): field is ContactFieldName {
  return field in EMPTY_CONTACT_VALUES;
}

/**
 * Sends a contact form submission to my inbox through Resend's REST API.
 * Needs RESEND_API_KEY and CONTACT_TO_EMAIL; CONTACT_FROM_EMAIL is optional. Rate limiting uses
 * Upstash Redis when its credentials are set (see rate-limit.ts).
 */
export async function sendMessage(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // A filled honeypot means a bot. Report success so it doesn't retry, and send nothing.
  if (readField(formData, CONTACT_HONEYPOT_FIELD)) {
    return { status: "success", values: EMPTY_CONTACT_VALUES, fieldErrors: {} };
  }

  const values: ContactFormValues = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    subject: readField(formData, "subject"),
    message: readField(formData, "message"),
  };

  const fieldErrors = validate(values);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "invalid", values, fieldErrors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return { status: "error", values, fieldErrors: {} };
  }

  if (!(await isContactSendAllowed(await readClientIp()))) {
    return { status: "rate-limited", values, fieldErrors: {} };
  }

  const notification = buildContactEmail(values, process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM, new Date());

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: notification.from,
        to: [to],
        reply_to: singleLine(values.email),
        subject: notification.subject,
        html: notification.html,
        text: notification.text,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`Contact form: Resend returned ${response.status}: ${await response.text()}`);
      return { status: "error", values, fieldErrors: {} };
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed.", error);
    return { status: "error", values, fieldErrors: {} };
  }

  return { status: "success", values: EMPTY_CONTACT_VALUES, fieldErrors: {} };
}
