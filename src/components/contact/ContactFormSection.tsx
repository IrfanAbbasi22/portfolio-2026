"use client";

import type { ChangeEvent, InputHTMLAttributes } from "react";
import { useContactForm, type ContactFormValues } from "@/hooks/useContactForm";
import MagneticButton from "@/components/ui/MagneticButton";
import { site } from "@/lib/site";

const FIELD_CLASS =
  "w-full rounded-2xl bg-white/95 border-0 text-navy placeholder:text-navy/75 text-sm focus:ring-2 focus:ring-navy focus:bg-white transition-all shadow-none";

/** One labelled field. The label is visually hidden (the placeholder shows the same
 *  word) but is the field's accessible name; an error is tied to it by aria-describedby. */
function Field({
  name,
  label,
  error,
  multiline,
  value,
  onChange,
  required,
  ...inputProps
}: {
  name: keyof ContactFormValues;
  label: string;
  error?: string;
  multiline?: boolean;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
} & Pick<InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete">) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    value,
    onChange,
    required,
    placeholder: label,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={5} className={`${FIELD_CLASS} p-6 resize-none`} />
      ) : (
        <input {...shared} {...inputProps} className={`${FIELD_CLASS} h-14 px-6`} />
      )}
      {error && (
        <p id={errorId} className="mt-1 pl-2 text-xs font-semibold text-ink">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactFormSection() {
  const { values, errors, status, setField, handleSubmit } = useContactForm();
  const bind = (name: keyof ContactFormValues) => ({
    value: values[name],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setField(name, event.target.value),
  });

  return (
    <section className="max-w-4xl mx-auto px-6 lg:px-8 mb-16">
      {/* Minimal Rounded Container Block in Soft Sage Tint (Direct match to reference) */}
      <div className="w-full bg-teal rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-14 lg:p-16 shadow-sm">
        <h2 className="text-center font-condensed text-3xl sm:text-4xl lg:text-5xl uppercase tracking-normal text-navy mb-8 sm:mb-10">
          Let&apos;s Talk About It
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field name="name" label="Name" error={errors.name} required type="text" autoComplete="given-name" {...bind("name")} />
            <Field name="surname" label="Surname" error={errors.surname} required type="text" autoComplete="family-name" {...bind("surname")} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field name="email" label="E-mail" error={errors.email} required type="email" autoComplete="email" {...bind("email")} />
            <Field name="phone" label="Mobile phone (optional)" type="tel" autoComplete="tel" {...bind("phone")} />
          </div>
          <Field name="message" label="Message" error={errors.message} required multiline {...bind("message")} />

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-6">
            <MagneticButton
              tone="dark"
              strength={30}
              strengthText={15}
              sizeClassName="w-full sm:w-auto px-10 py-3.5 rounded-2xl shadow-sm"
              textClassName="text-xs font-bold uppercase tracking-[0.16em]"
              textColorClassName="text-cream group-hover/btn:text-ink group-focus-visible/btn:text-ink"
              fillClassName="bg-coral"
              type="submit"
            >
              Send Message
            </MagneticButton>
          </div>
          {/* Announced to screen readers when it changes. */}
          <p role="status" className="text-center pt-2 text-navy font-semibold text-xs tracking-wider">
            {status === "opened" && (
              <>
                Your e-mail app should now open with the message ready to send. If it
                didn&apos;t, write to{" "}
                <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                  {site.email}
                </a>
                .
              </>
            )}
          </p>
        </form>
      </div>
      {/* Clean Location & Availability Footnote */}
      <div className="mt-8 text-center">
        <p className="text-xs sm:text-xs uppercase tracking-[0.2em] font-semibold text-navy/80">
          New Delhi, India • UTC +05:30
        </p>
      </div>
    </section>
  );
}
