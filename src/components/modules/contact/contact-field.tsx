import { cn } from "@/lib/utils/classnames";
import type { ContactFieldCopy, ContactFieldName } from "@/types/content";

const CONTROL_CLASSES =
  "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm transition outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 aria-invalid:border-danger aria-invalid:focus:ring-danger/20";

export type ContactFieldProps = {
  name: ContactFieldName;
  copy: ContactFieldCopy;
  /** Value to refill after a failed send. */
  defaultValue: string;
  maxLength: number;
  error?: string;
  type?: "text" | "email";
  isRequired?: boolean;
  /** Renders a textarea instead of an input. */
  isMultiline?: boolean;
  className?: string;
};

/** One labeled contact form control with its validation message. */
export default function ContactField({
  name,
  copy,
  defaultValue,
  maxLength,
  error,
  type = "text",
  isRequired = false,
  isMultiline = false,
  className,
}: ContactFieldProps) {
  const errorId = `${name}-error`;
  const controlProps = {
    id: name,
    name,
    defaultValue,
    maxLength,
    required: isRequired,
    placeholder: copy.placeholder,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={name} className="text-sm font-medium text-fg-muted">
        {copy.label}
      </label>
      {isMultiline ? (
        <textarea rows={4} className={cn(CONTROL_CLASSES, "resize-none")} {...controlProps} />
      ) : (
        <input type={type} className={CONTROL_CLASSES} {...controlProps} />
      )}
      {error && (
        <p id={errorId} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
