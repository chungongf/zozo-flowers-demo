"use client";

import { FormEvent, useState } from "react";
import { BUSINESS } from "@/lib/site";

const OCCASIONS = [
  "Birthday",
  "Anniversary",
  "Romance",
  "Sympathy",
  "Get well",
  "Wedding or event",
  "Just because",
  "Other",
];

const BUDGETS = [
  "Sample / Placeholder: under $50",
  "Sample / Placeholder: $50 – $85",
  "Sample / Placeholder: $85 – $150",
  "Sample / Placeholder: $150+",
  "Need guidance",
];

const PALETTES = [
  { id: "blush", label: "Blush & ivory", swatch: "#E8C4C0" },
  { id: "sage", label: "Sage & cream", swatch: "#3B5947" },
  { id: "sunset", label: "Sunset brights", swatch: "#E09A4A" },
  { id: "tropical", label: "Tropical greens", swatch: "#2F6B4F" },
  { id: "white", label: "All white", swatch: "#F4F0E8" },
  { id: "designer", label: "Florist's choice", swatch: "#C87D7B" },
];

type FormState = {
  occasion: string;
  budget: string;
  date: string;
  palette: string;
  name: string;
  contact: string;
  notes: string;
};

const INITIAL: FormState = {
  occasion: "",
  budget: "",
  date: "",
  palette: "",
  name: "",
  contact: "",
  notes: "",
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10;
}

export function CustomOrderForm() {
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
    if (!values.occasion) next.occasion = "Please choose an occasion.";
    if (!values.budget) next.budget = "Please choose a sample budget range.";
    if (!values.date) next.date = "Please choose a delivery or pickup date.";
    if (!values.palette) next.palette = "Please choose a color palette.";
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!values.contact.trim()) {
      next.contact = "Please enter a phone number or email.";
    } else if (!isEmail(values.contact.trim()) && !isPhone(values.contact.trim())) {
      next.contact = "Enter a valid email or a phone number with at least 10 digits.";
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
        <h2 className="mt-2 font-serif text-3xl text-sage">Inquiry simulated locally</h2>
        <p className="mt-4 leading-7 text-charcoal/80">
          Thank you, {form.name.trim()}. This independent demonstration concept
          stores the inquiry only in your browser for this preview. Nothing was
          sent to Zozo Flowers, and no order was placed.
        </p>
        <p className="mt-3 leading-7 text-charcoal/80">
          To reach the studio directly, call{" "}
          <a className="font-semibold text-sage underline" href={`tel:${BUSINESS.phoneTel}`}>
            {BUSINESS.phoneDisplay}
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
          Start another demo inquiry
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
        <label htmlFor="occasion" className="block text-sm font-semibold">
          Occasion
        </label>
        <select
          id="occasion"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.occasion}
          onChange={(event) => update("occasion", event.target.value)}
          aria-invalid={Boolean(errors.occasion)}
        >
          <option value="">Select an occasion</option>
          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
        {errors.occasion ? (
          <p className="mt-1 text-sm text-rose">{errors.occasion}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-semibold">
          Budget range
        </label>
        <select
          id="budget"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.budget}
          onChange={(event) => update("budget", event.target.value)}
          aria-invalid={Boolean(errors.budget)}
        >
          <option value="">Select a sample budget</option>
          {BUDGETS.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
        {errors.budget ? <p className="mt-1 text-sm text-rose">{errors.budget}</p> : null}
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-semibold">
          Delivery / pickup date
        </label>
        <input
          id="date"
          type="date"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.date}
          onChange={(event) => update("date", event.target.value)}
          aria-invalid={Boolean(errors.date)}
        />
        {errors.date ? <p className="mt-1 text-sm text-rose">{errors.date}</p> : null}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold">Color palette</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {PALETTES.map((palette) => {
            const selected = form.palette === palette.id;
            return (
              <button
                key={palette.id}
                type="button"
                className={`tap-target flex items-center gap-3 rounded-2xl border px-3 text-left text-sm ${
                  selected ? "border-sage bg-sage/10" : "border-sage/20 bg-ivory"
                }`}
                aria-pressed={selected}
                onClick={() => update("palette", palette.id)}
              >
                <span
                  className="h-6 w-6 rounded-full border border-charcoal/10"
                  style={{ backgroundColor: palette.swatch }}
                />
                {palette.label}
              </button>
            );
          })}
        </div>
        {errors.palette ? (
          <p className="mt-1 text-sm text-rose">{errors.palette}</p>
        ) : null}
      </fieldset>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold">
          Name
        </label>
        <input
          id="name"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <p className="mt-1 text-sm text-rose">{errors.name}</p> : null}
      </div>

      <div>
        <label htmlFor="contact" className="block text-sm font-semibold">
          Phone or email
        </label>
        <input
          id="contact"
          className="tap-target mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3"
          value={form.contact}
          onChange={(event) => update("contact", event.target.value)}
          autoComplete="email"
          aria-invalid={Boolean(errors.contact)}
        />
        {errors.contact ? (
          <p className="mt-1 text-sm text-rose">{errors.contact}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold">
          Notes
        </label>
        <textarea
          id="notes"
          rows={4}
          className="mt-2 w-full rounded-2xl border border-sage/20 bg-ivory px-3 py-3"
          value={form.notes}
          onChange={(event) => update("notes", event.target.value)}
        />
      </div>

      <p className="text-sm leading-6 text-charcoal/70">
        Submitting this form only runs a local demonstration. Inquiries in this
        independent demo concept are simulated locally and nothing is sent to
        Zozo Flowers.
      </p>
      <button
        type="submit"
        className="tap-target w-full rounded-full bg-sage px-5 text-sm font-semibold text-ivory sm:w-auto"
      >
        Submit demo inquiry
      </button>
    </form>
  );
}
