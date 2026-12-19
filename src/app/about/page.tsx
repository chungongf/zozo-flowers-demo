import type { Metadata } from "next";
import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Zozo Flowers Demo Concept",
  description:
    "About the Zozo Flowers East Orlando studio demonstration concept on East Colonial Drive.",
};

const pillars = [
  {
    title: "Handcrafted arrangements",
    copy: "Bouquets and vase designs composed stem by stem for birthdays, romance, sympathy, and everyday gifting.",
  },
  {
    title: "Event florals",
    copy: "Wedding, quinceañera, and hosted-event flowers planned around palette, venue, and tablescape scale.",
  },
  {
    title: "Local Orlando delivery",
    copy: "East Orlando, UCF / Alafaya, and nearby neighborhood delivery from the East Colonial Drive studio.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
            About the studio
          </p>
          <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
            A botanical studio on East Colonial Drive
          </h1>
          <p className="mt-4 leading-7 text-charcoal/80">
            Zozo Flowers works from {BUSINESS.address}, serving East Orlando with
            custom floral arrangements, wedding and event florals, and local
            delivery. This page tells that location-and-craft story for a
            demonstration website. It does not invent an owner biography, a
            founding year, or a client history.
          </p>
          <p className="mt-4 leading-7 text-charcoal/80">
            The work is practical and floral: choose stems, build the bouquet,
            wrap it cleanly, and get it to the recipient or the celebration.
            Visitors can call {BUSINESS.phoneDisplay} or stop by the studio once
            hours are confirmed by the owner.
          </p>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <SiteImage
            src="/images/studio-hands.webp"
            alt="Florist hands tying a ribbon around a mixed bouquet"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-serif text-3xl text-sage">Service pillars</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-3xl border border-sage/10 bg-ivory p-5"
              >
                <h3 className="font-serif text-2xl text-sage">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/75">
                  {pillar.copy}
                </p>
              </article>
            ))}
          </div>
          <Link
            href="/contact/"
            className="tap-target mt-8 inline-flex items-center justify-center rounded-full bg-sage px-5 text-sm font-semibold text-ivory"
          >
            Plan a studio visit
          </Link>
        </div>
      </section>
    </main>
  );
}
