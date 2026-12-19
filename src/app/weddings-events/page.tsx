import type { Metadata } from "next";
import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Weddings & Events | Zozo Flowers Demo Concept",
  description:
    "Sample wedding, quinceañera, and corporate event floral packages for a Zozo Flowers demonstration concept in East Orlando.",
};

const packages = [
  {
    name: "Wedding florals",
    tier: "Sample / starting concept tier",
    price: "from $1,200",
    image: "/images/wedding-bridal.webp",
    alt: "Bride holding a mixed floral bouquet",
    copy: "Bridal bouquet, boutonnieres, and ceremony accents designed around the couple’s palette.",
  },
  {
    name: "Quinceañera florals",
    tier: "Sample / starting concept tier",
    price: "from $850",
    image: "/images/romantic-peony.webp",
    alt: "Peach and blush peony arrangement",
    copy: "Bouquet, corsage, and reception color story for a quinceañera celebration.",
  },
  {
    name: "Corporate & hosted events",
    tier: "Sample / starting concept tier",
    price: "from $450",
    image: "/images/event-centerpiece.webp",
    alt: "Pink hydrangea centerpieces on a dining table",
    copy: "Lobby arrangements, tablescapes, and hosted-event florals for Orlando gatherings.",
  },
];

const steps = [
  {
    title: "Share the date and venue",
    copy: "Tell the studio the occasion, guest count, and East Orlando or greater Orlando location.",
  },
  {
    title: "Review a sample palette",
    copy: "Discuss flowers, greenery, and tablescape scale. Final design is confirmed with the owner.",
  },
  {
    title: "Confirm delivery or install",
    copy: "Studio pickup at 13781 E Colonial Dr Ste G or event delivery, based on the confirmed plan.",
  },
];

export default function WeddingsEventsPage() {
  return (
    <main>
      <section className="relative min-h-[52vh] overflow-hidden">
        <SiteImage
          src="/images/wedding-tablescape.webp"
          alt="Reception tablescape with garden flower centerpieces"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/35" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-6xl items-end px-4 py-12">
          <div className="max-w-2xl rounded-[2rem] bg-ivory/85 p-6 backdrop-blur-md sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
              Weddings & events
            </p>
            <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
              Event florals for Orlando celebrations
            </h1>
            <p className="mt-4 leading-7 text-charcoal/80">
              Wedding, quinceañera, and corporate floral design concepts from the
              East Colonial Drive studio. Package amounts below are sample
              starting tiers, to be confirmed by the owner.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-sage">Sample event packages</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {packages.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-3xl border border-sage/10 bg-white"
            >
              <div className="relative aspect-[4/3]">
                <SiteImage
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">
                  {item.tier}
                </p>
                <h3 className="font-serif text-2xl text-sage">{item.name}</h3>
                <p className="text-sm leading-6 text-charcoal/75">{item.copy}</p>
                <p className="text-sm font-semibold">
                  Sample / Placeholder: {item.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <SiteImage
              src="/images/event-centerpiece.webp"
              alt="Tablescape with hydrangea and rose centerpieces"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
              Tablescape showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl text-sage">
              Centerpieces that hold the room
            </h2>
            <p className="mt-4 leading-7 text-charcoal/80">
              Reception tables, sweetheart tables, and hosted dinners can be
              styled with garden roses, hydrangea, and Florida greenery. These
              photographs are royalty-free demonstration images, not a portfolio
              of completed Zozo Flowers events.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl text-sage">Consultation process</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-3xl border border-sage/10 bg-white p-5"
            >
              <p className="text-sm font-semibold text-rose">Step {index + 1}</p>
              <h3 className="mt-2 font-serif text-2xl text-sage">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-charcoal/75">{step.copy}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/custom-orders/"
            className="tap-target inline-flex items-center justify-center rounded-full bg-sage px-5 text-sm font-semibold text-ivory"
          >
            Request an event consultation
          </Link>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="tap-target inline-flex items-center justify-center rounded-full border border-sage/30 px-5 text-sm font-semibold text-sage"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}
