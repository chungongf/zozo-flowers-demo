"use client";

import { FormEvent, useState } from "react";
import { BUSINESS } from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string) {
  return value.replace(/\D/g, "").length >= 10;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!isPhone(values.phone)) {
      next.phone = "Please enter a phone number with at least 10 digits.";
    }
    if (!isEmail(values.email.trim())) next.email = "Please enter a valid email.";
    if (values.message.trim().length < 10) {
      next.message = "Please share a short message or the service you need.";
    }
    return next;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-sage/15 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">
          Demo confirmation
        </p>
        <h2 className="mt-2 font-serif text-3xl text-sage">Message simulated locally</h2>
        <p className="mt-4 leading-7 text-charcoal/80">
          Thank you, {form.name.trim()}. This independent demonstration concept
          simulated your inquiry in the browser only. Nothing was sent to Zozo
          Flowers.
        </p>
        <p className="mt-3 leading-7 text-charcoal/80">
          For a real conversation, call{" "}
          <a className="font-semibold text-sage underline" href={`tel:${BUSINESS.phoneTel}`}>
            {BUSINESS.phoneDisplay}
          </a>{" "}
          or email{" "}
          <a className="font-semibold text-sage underline" href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>
          .
        </p>
        <button
          type="button"
          className="tap-target mt-6 rounded-full bg-sage px-5 text-sm font-semibold text-ivory"
          onClick={() => {
            setForm(INITIAL);
            setErrors({});
            setSubmitted(false);
          }}
        >
          Send another demo message
        </button>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 rounded-3xl border border-sage/15 bg-white p-6 shadow-sm"
      onSubmit={onSubmit}
      noValidate
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold">
          Name
        </label>
        <input
          id="contact-name"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <p className="mt-1 text-sm text-rose">{errors.name}</p> : null}
      </div>
      <div>
        <label htmlFor="contact-phone" className="block text-sm font-semibold">
          Phone
        </label>
        <input
          id="contact-phone"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone ? <p className="mt-1 text-sm text-rose">{errors.phone}</p> : null}
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <p className="mt-1 text-sm text-rose">{errors.email}</p> : null}
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold">
          Message / service needed
        </label>
        <textarea
          id="contact-message"
          rows={5}
          className="mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3 py-3"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? (
          <p className="mt-1 text-sm text-rose">{errors.message}</p>
        ) : null}
      </div>
      <p className="text-sm leading-6 text-charcoal/70">
        This contact form is a local demonstration. Submissions are simulated in
        the browser and are not delivered to Zozo Flowers.
      </p>
      <button
        type="submit"
        className="tap-target w-full rounded-full bg-sage px-5 text-sm font-semibold text-ivory sm:w-auto"
      >
        Submit demo message
      </button>
    </form>
  );
}
