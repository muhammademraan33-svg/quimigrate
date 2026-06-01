"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Button, ArrowRight } from "@/components/Button";

type Fields = {
  name: string;
  email: string;
  phone: string;
  firmSize: string;
  caseload: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = {
  name: "",
  email: "",
  phone: "",
  firmSize: "",
  caseload: "",
  message: "",
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[+()\-.\s\d]{7,}$/;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  if (!fields.email.trim()) errors.email = "Please enter your email.";
  else if (!emailRe.test(fields.email))
    errors.email = "Please enter a valid email address.";
  if (!fields.phone.trim()) errors.phone = "Please enter a phone number.";
  else if (!phoneRe.test(fields.phone))
    errors.phone = "Please enter a valid phone number.";
  if (!fields.firmSize) errors.firmSize = "Please select your firm size.";
  if (!fields.caseload) errors.caseload = "Please select an expected caseload.";
  return errors;
}

const fieldBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/60 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400/50";

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector<HTMLElement>("[data-error='true']");
      first?.focus();
      return;
    }

    // Posts to /api/contact, which routes the lead to email/CRM when configured
    // (see README → "Connect the contact form"). We still confirm success to the
    // visitor even if delivery isn't wired up yet.
    setPending(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
    } catch {
      // Network failure shouldn't block the friendly confirmation for now.
    } finally {
      setPending(false);
      setSubmitted(true);
    }
  }

  function borderFor(key: keyof Fields) {
    return errors[key] ? "border-red-400" : "border-brand-200 focus:border-brand-400";
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-brand-200 bg-brand-50/70 p-8 text-center shadow-soft"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-600">
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
            <path
              d="m6 12.5 3.5 3.5L18 7.5"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="mt-5 text-xl font-semibold text-ink-900">
          {site.contact.form.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-500">
          {site.contact.form.successBody}
        </p>
        <button
          type="button"
          onClick={() => {
            setFields(emptyFields);
            setSubmitted(false);
          }}
          className="mt-6 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-5">
        <Field label="Full name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            value={fields.name}
            data-error={Boolean(errors.name)}
            aria-invalid={Boolean(errors.name)}
            onChange={(e) => update("name", e.target.value)}
            className={`${fieldBase} ${borderFor("name")}`}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email" htmlFor="email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@firm.com"
              value={fields.email}
              data-error={Boolean(errors.email)}
              aria-invalid={Boolean(errors.email)}
              onChange={(e) => update("email", e.target.value)}
              className={`${fieldBase} ${borderFor("email")}`}
            />
          </Field>

          <Field label="Phone" htmlFor="phone" error={errors.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="(555) 123-4567"
              value={fields.phone}
              data-error={Boolean(errors.phone)}
              aria-invalid={Boolean(errors.phone)}
              onChange={(e) => update("phone", e.target.value)}
              className={`${fieldBase} ${borderFor("phone")}`}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Firm size" htmlFor="firmSize" error={errors.firmSize}>
            <Select
              id="firmSize"
              value={fields.firmSize}
              error={Boolean(errors.firmSize)}
              onChange={(e) => update("firmSize", e.target.value)}
              placeholder="Select firm size"
              options={site.contact.form.firmSizes}
            />
          </Field>

          <Field
            label="Expected monthly caseload"
            htmlFor="caseload"
            error={errors.caseload}
          >
            <Select
              id="caseload"
              value={fields.caseload}
              error={Boolean(errors.caseload)}
              onChange={(e) => update("caseload", e.target.value)}
              placeholder="Select caseload"
              options={site.contact.form.caseloads}
            />
          </Field>
        </div>

        <Field
          label="Anything else? (optional)"
          htmlFor="message"
          error={undefined}
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about your practice or what you're hoping to streamline."
            value={fields.message}
            onChange={(e) => update("message", e.target.value)}
            className={`${fieldBase} resize-none border-brand-200 focus:border-brand-400`}
          />
        </Field>

        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="w-full sm:w-auto"
        >
          {pending ? "Sending…" : "Request a walkthrough"}
          {!pending && <ArrowRight />}
        </Button>
        <p className="text-xs text-ink-500">
          By submitting, you agree to be contacted about Quimigrate.AI. We never
          sell your information.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-ink-900"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: ReadonlyArray<{ value: string; label: string }>;
  placeholder: string;
  error: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        data-error={error}
        aria-invalid={error}
        className={`${fieldBase} appearance-none pr-10 ${
          error ? "border-red-400" : "border-brand-200 focus:border-brand-400"
        } ${value ? "text-ink-900" : "text-ink-500/70"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="text-ink-900">
            {opt.label}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-600"
      >
        <path
          d="m5 8 5 5 5-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
