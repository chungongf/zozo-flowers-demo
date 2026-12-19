import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { BUSINESS, MAP_EMBED_SRC, MAPS_LINK, SAMPLE_HOURS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Zozo Flowers Demo Concept",
  description:
    "Contact details for Zozo Flowers at 13781 E Colonial Dr Ste G, Orlando, FL 32826. Call (689) 271-3570.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
        Contact
      </p>
      <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
        Visit or call the East Colonial Drive studio
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-3xl border border-sage/10 bg-white p-6">
            <h2 className="font-serif text-2xl text-sage">Studio details</h2>
            <ul className="mt-4 space-y-3 text-base leading-7">
              <li>
                <a className="font-semibold text-sage underline" href={`tel:${BUSINESS.phoneTel}`}>
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  className="font-semibold text-sage underline"
                  href={`mailto:${BUSINESS.email}`}
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                <a
                  className="font-semibold text-sage underline"
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  {BUSINESS.address}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm font-semibold">
                Sample / Placeholder studio hours
              </p>
              <p className="mt-1 text-sm text-charcoal/70">
                To be confirmed by the owner.
              </p>
              <ul className="mt-3 space-y-1 text-sm leading-6">
                {SAMPLE_HOURS.map((row) => (
                  <li key={row.day}>
                    {row.day}: {row.hours}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-sage/10 bg-white">
            <iframe
              title="Map of Zozo Flowers at 13781 E Colonial Dr Ste G, Orlando, FL 32826"
              src={MAP_EMBED_SRC}
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}
