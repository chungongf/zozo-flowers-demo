import Link from "next/link";
import { CustomOrderForm } from "@/components/CustomOrderForm";
import { FloristJsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { ARRANGEMENTS } from "@/lib/catalog";
import { BUSINESS } from "@/lib/site";

const highlights = ARRANGEMENTS.slice(0, 3);

export default function HomePage() {
  return (
    <main>
      <FloristJsonLd />
      <section className="relative min-h-[70vh] overflow-hidden sm:min-h-[78vh]">
        <SiteImage
          src="/images/hero-bouquet.webp"
          alt="Hand-tied garden bouquet with roses, berries, and eucalyptus"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/25" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl items-end px-4 py-6 sm:min-h-[78vh] sm:items-center sm:py-10">
          <div className="max-w-xl rounded-[2rem] border border-white/50 bg-ivory/80 p-5 shadow-xl backdrop-blur-md sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
              East Orlando studio · 32826
            </p>
            <h1 className="mt-3 font-serif text-[2rem] leading-tight text-sage sm:text-5xl">
              {BUSINESS.headline}
            </h1>
            <p className="mt-3 text-base leading-7 text-charcoal/80 sm:mt-4 sm:text-lg">
              {BUSINESS.subheadline}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row">
              <Link
                href="/custom-orders/"
                className="tap-target inline-flex items-center justify-center rounded-full bg-sage px-5 text-sm font-semibold text-ivory"
              >
                Order Custom Bouquet
              </Link>
              <Link
                href="/weddings-events/"
                className="tap-target inline-flex items-center justify-center rounded-full border border-sage/30 bg-ivory px-5 text-sm font-semibold text-sage"
              >
                Book Event Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
              Signature arrangements
            </p>
            <h2 className="mt-2 font-serif text-3xl text-sage sm:text-4xl">
              Studio favorites for everyday gifting
            </h2>
          </div>
          <Link
            href="/shop/"
            className="tap-target inline-flex items-center text-sm font-semibold text-sage underline-offset-4 hover:underline"
          >
            Browse the sample shop
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl border border-sage/10 bg-white"
            >
              <div className="relative aspect-[4/5]">
                <SiteImage
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-2xl text-sage">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-charcoal/75">
                  {item.description}
                </p>
                <p className="mt-3 text-sm font-semibold">
                  Sample / Placeholder price: {item.samplePrice}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sage text-ivory">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/70">
              East Orlando & UCF delivery
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">
              Same-day Orlando delivery from East Colonial Drive
            </h2>
            <p className="mt-4 leading-7 text-ivory/85">
              The studio at {BUSINESS.address} is positioned for East Orlando,
              UCF / Alafaya, Waterford Lakes, and nearby neighborhoods. Call to
              confirm same-day availability for your address.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="tap-target inline-flex items-center justify-center rounded-full bg-ivory px-5 text-sm font-semibold text-sage"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/delivery-areas/"
                className="tap-target inline-flex items-center justify-center rounded-full border border-ivory/40 px-5 text-sm font-semibold text-ivory"
              >
                View delivery areas
              </Link>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <SiteImage
              src="/images/studio-market.webp"
              alt="Flower market buckets of roses, tulips, and greenery"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
            Quick custom floral inquiry
          </p>
          <h2 className="mt-2 font-serif text-3xl text-sage sm:text-4xl">
            Tell the studio what you have in mind
          </h2>
          <p className="mt-4 leading-7 text-charcoal/80">
            Share the occasion, sample budget, palette, and date. This form is a
            local demonstration only. For a live request, call{" "}
            <a className="font-semibold text-sage underline" href={`tel:${BUSINESS.phoneTel}`}>
              {BUSINESS.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <CustomOrderForm />
      </section>
    </main>
  );
}
