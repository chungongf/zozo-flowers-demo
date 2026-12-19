import type { Metadata } from "next";
import { CustomOrderForm } from "@/components/CustomOrderForm";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Orders | Zozo Flowers Demo Concept",
  description:
    "Start a sample custom floral inquiry for the Zozo Flowers demonstration concept. Demo submissions stay in the browser.",
};

export default function CustomOrdersPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
          Custom orders
        </p>
        <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
          Design a custom bouquet or event piece
        </h1>
        <p className="mt-4 leading-7 text-charcoal/80">
          Use this inquiry form to outline occasion, sample budget, date, and
          palette. Client-side validation runs in the browser. Inquiries in this
          independent demo concept are simulated locally and nothing is sent to
          Zozo Flowers.
        </p>
        <p className="mt-4 leading-7 text-charcoal/80">
          To speak with the studio, call{" "}
          <a className="font-semibold text-sage underline" href={`tel:${BUSINESS.phoneTel}`}>
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
      </div>
      <CustomOrderForm />
    </main>
  );
}
