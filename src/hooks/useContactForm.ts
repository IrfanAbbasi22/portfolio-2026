"use client";

import { useCallback, useState } from "react";
import { site } from "@/lib/site";

export interface ContactFormValues {
  name: string;
  surname: string;
  email: string;
  phone: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  surname: "",
  email: "",
  phone: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.surname.trim()) errors.surname = "Surname is required.";

  if (!values.email.trim()) {
    errors.email = "E-mail is required.";
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Enter a valid e-mail address.";
  }

  if (!values.message.trim()) errors.message = "Message is required.";

  return errors;
}

/** A mailto: link carrying the whole message, so it reaches the inbox without a backend. */
function toMailto(values: ContactFormValues) {
  const name = `${values.name.trim()} ${values.surname.trim()}`;
  const body = [
    values.message.trim(),
    "",
    "—",
    name,
    values.email.trim(),
    values.phone.trim(),
  ]
    .filter((line, i, lines) => line !== "" || i < lines.length - 1)
    .join("\n");
  const params = new URLSearchParams({ subject: `Hello from ${name}`, body });
  // URLSearchParams encodes spaces as "+", which mail apps show literally.
  return `mailto:${site.email}?${params.toString().replace(/\+/g, "%20")}`;
}

/**
 * Drives the Contact page form: local state and validation, then hands the message to
 * the visitor's own e-mail app, addressed and filled in.
 *
 * TODO(Irfan): to receive messages without the visitor's mail app, connect a form backend
 * (e.g. Formspree, or a Next.js route handler that sends with Resend) and POST here.
 */
export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const setField = useCallback(
    <K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validate(values);
      setErrors(nextErrors);

      const invalid = Object.keys(nextErrors) as (keyof ContactFormValues)[];
      if (invalid.length > 0) {
        setStatus("idle");
        // Take keyboard and screen-reader users straight to the first problem.
        document.getElementById(`contact-${invalid[0]}`)?.focus();
        return;
      }

      window.location.href = toMailto(values);
      setStatus("opened");
    },
    [values],
  );

  return { values, errors, status, setField, handleSubmit };
}
