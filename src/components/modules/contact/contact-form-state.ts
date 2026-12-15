import type { ContactFieldName } from "@/types/content";

// Shared by the form (client) and the send action (server). A "use server" file may only export
// async functions, so these live here instead of next to the action.

export type ContactFormValues = Record<ContactFieldName, string>;

export type ContactFormState = {
  status: "idle" | "success" | "invalid" | "rate-limited" | "error";
  /** Field values sent back after a failed send, so the form refills instead of clearing. */
  values: ContactFormValues;
  fieldErrors: Partial<Record<ContactFieldName, string>>;
};

export const EMPTY_CONTACT_VALUES: ContactFormValues = { name: "", email: "", subject: "", message: "" };

export const INITIAL_CONTACT_FORM_STATE: ContactFormState = {
  status: "idle",
  values: EMPTY_CONTACT_VALUES,
  fieldErrors: {},
};

/** Longest value accepted per field. The inputs use the same limits as `maxLength`. */
export const CONTACT_MAX_LENGTH: Record<ContactFieldName, number> = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
};

/**
 * Hidden field that people never see or fill in. Simple spam bots fill every field, so a value
 * here means the submission is dropped without sending.
 */
export const CONTACT_HONEYPOT_FIELD = "company";
