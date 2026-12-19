import type { Metadata } from "next";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delivery Areas | Zozo Flowers Demo Concept",
  description:
    "East Orlando, UCF, Waterford Lakes, Oviedo, Winter Park, and Downtown Orlando delivery zones for the Zozo Flowers demonstration concept.",
};

const zones = [
  {
    name: "East Orlando",
    copy: "Neighborhood delivery around the East Colonial Drive studio.",
  },
  {
    name: "UCF / Alafaya",
    copy: "Campus-adjacent and Alafaya Trail deliveries for students, families, and offices.",
  },
  {
    name: "E Colonial Dr corridor",
    copy: "Studio-adjacent drop-off along East Colonial Drive in the 32826 area.",
  },
  {
    name: "Waterford Lakes",
    copy: "Residential and retail delivery for Waterford Lakes celebrations.",
  },
  {
    name: "Oviedo",
    copy: "Nearby Seminole County delivery, confirmed by address and timing.",
  },
  {
    name: "Winter Park",
    copy: "Select Winter Park delivery for bouquets and event pieces.",
  },
  {
    name: "Downtown Orlando",
    copy: "Downtown and central Orlando delivery, scheduled with the studio.",
  },
];

export default function DeliveryAreasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
        Delivery areas
      </p>
      <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
        East Orlando delivery and studio pickup
      </h1>
      <p className="mt-4 max-w-3xl leading-7 text-charcoal/80">
        Zozo Flowers is located at {BUSINESS.address}. Same-day delivery depends
        on the order and route. Call the studio to confirm timing for your
        neighborhood.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {zones.map((zone) => (
          <article
            key={zone.name}
            className="rounded-3xl border border-sage/10 bg-white p-5"
          >
            <h2 className="font-serif text-2xl text-sage">{zone.name}</h2>
            <p className="mt-3 text-sm leading-6 text-charcoal/75">{zone.copy}</p>
          </article>
        ))}
      </div>
      <section className="mt-12 rounded-[2rem] bg-sage p-6 text-ivory sm:p-8">
        <h2 className="font-serif text-3xl">Studio pickup</h2>
        <p className="mt-3 max-w-2xl leading-7 text-ivory/85">
          Pickup is available at {BUSINESS.address}. Sample / Placeholder studio
          hours are listed on the contact page and should be confirmed with the
          owner.
        </p>
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="tap-target mt-6 inline-flex items-center justify-center rounded-full bg-ivory px-5 text-sm font-semibold text-sage"
        >
          Call for same-day delivery · {BUSINESS.phoneDisplay}
        </a>
      </section>
    </main>
  );
}
