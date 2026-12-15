"use client";

import { useActionState } from "react";

import ContactField from "@/components/modules/contact/contact-field";
import {
  CONTACT_HONEYPOT_FIELD,
  CONTACT_MAX_LENGTH,
  INITIAL_CONTACT_FORM_STATE,
} from "@/components/modules/contact/contact-form-state";
import type { ContactFormState } from "@/components/modules/contact/contact-form-state";
import { sendMessage } from "@/components/modules/contact/send-message";
import MagneticButton from "@/components/shared/motion/magnetic-button";
import { contactContent } from "@/content/portfolio-data";
import { cn } from "@/lib/utils/classnames";

const STATUS_MESSAGE: Record<ContactFormState["status"], string> = {
  idle: "",
  success: contactContent.successMessage,
  invalid: contactContent.invalidMessage,
  "rate-limited": contactContent.rateLimitedMessage,
  error: contactContent.errorMessage,
};

/** The contact form. Submits to the `sendMessage` server action and shows the result inline. */
export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendMessage, INITIAL_CONTACT_FORM_STATE);
  const { fields, responseNote, submitLabel, sendingLabel } = contactContent;

  return (
    <form action={formAction} className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <ContactField
        name="name"
        copy={fields.name}
        defaultValue={state.values.name}
        maxLength={CONTACT_MAX_LENGTH.name}
        error={state.fieldErrors.name}
        isRequired
      />
      <ContactField
        name="email"
        type="email"
        copy={fields.email}
        defaultValue={state.values.email}
        maxLength={CONTACT_MAX_LENGTH.email}
        error={state.fieldErrors.email}
        isRequired
      />
      <ContactField
        name="subject"
        copy={fields.subject}
        defaultValue={state.values.subject}
        maxLength={CONTACT_MAX_LENGTH.subject}
        error={state.fieldErrors.subject}
        className="md:col-span-2"
      />
      <ContactField
        name="message"
        copy={fields.message}
        defaultValue={state.values.message}
        maxLength={CONTACT_MAX_LENGTH.message}
        error={state.fieldErrors.message}
        className="md:col-span-2"
        isRequired
        isMultiline
      />

      {/* Spam trap: invisible to people and screen readers, see CONTACT_HONEYPOT_FIELD. */}
      <input
        type="text"
        name={CONTACT_HONEYPOT_FIELD}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />

      <div className="mt-1 flex flex-col justify-between gap-3 sm:flex-row sm:items-center md:col-span-2">
        <p className="text-xs text-fg-muted">{responseNote}</p>
        <MagneticButton
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-7 py-3 text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? sendingLabel : submitLabel}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
            aria-hidden="true"
          >
            <path
              d="M4 12h14m0 0-6-6m6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </MagneticButton>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "text-sm md:col-span-2",
          state.status === "success" ? "text-accent-2" : "text-danger",
          !STATUS_MESSAGE[state.status] && "sr-only",
        )}
      >
        {STATUS_MESSAGE[state.status]}
      </p>
    </form>
  );
}
