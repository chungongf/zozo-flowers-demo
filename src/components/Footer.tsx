import Link from "next/link";
import { BUSINESS, NAV_LINKS, SAMPLE_HOURS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-sage/10 bg-sage text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">Zozo Flowers</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ivory/85">
            Custom floral arrangements and event florals from the East Colonial
            Drive studio in Orlando, FL 32826.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ivory/70">
            Visit & contact
          </p>
          <address className="mt-3 not-italic text-sm leading-7 text-ivory/90">
            {BUSINESS.address}
            <br />
            <a className="underline-offset-4 hover:underline" href={`tel:${BUSINESS.phoneTel}`}>
              {BUSINESS.phoneDisplay}
            </a>
            <br />
            <a
              className="underline-offset-4 hover:underline"
              href={`mailto:${BUSINESS.email}`}
            >
              {BUSINESS.email}
            </a>
          </address>
          <p className="mt-4 text-sm text-ivory/80">
            Sample / Placeholder studio hours, to be confirmed by the owner:
          </p>
          <ul className="mt-1 text-sm leading-6 text-ivory/90">
            {SAMPLE_HOURS.map((row) => (
              <li key={row.day}>
                {row.day}: {row.hours}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ivory/70">
            Explore
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link className="tap-target inline-flex items-center hover:underline" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-6 text-sm leading-6 text-ivory/85">
          <p>
            This website is an independent demonstration concept prepared by
            Albert Funwi&apos;s website development agency for demonstration
            purposes only. It is not an existing, official, or approved website
            for Zozo Flowers, and it does not imply an existing client
            relationship.
          </p>
          <p>
            Sample prices, sample studio hours, and sample event tiers are
            placeholders to be confirmed by the owner. Floral photography is
            royalty-free demonstration imagery and does not depict Zozo
            Flowers&apos; actual inventory or completed work.
          </p>
        </div>
      </div>
    </footer>
  );
}
