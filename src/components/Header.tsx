"use client";

import Link from "next/link";
import { useState } from "react";
import { BUSINESS, NAV_LINKS, SAMPLE_HOURS_SHORT } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sage/10 bg-ivory/95 backdrop-blur">
      <div className="border-b border-sage/10 bg-sage text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col gap-0.5 px-4 py-1.5 text-[11px] leading-4 sm:flex-row sm:items-center sm:justify-between sm:py-2 sm:text-sm sm:leading-5">
          <p>East Colonial Dr studio · {BUSINESS.address}</p>
          <p>
            {SAMPLE_HOURS_SHORT}{" "}
            <span className="font-semibold">(Sample / Placeholder)</span>
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="tap-target flex items-center gap-2">
          <span className="font-serif text-2xl tracking-tight text-sage">
            Zozo Flowers
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="tap-target inline-flex items-center rounded-full px-3 text-sm text-charcoal/80 transition hover:bg-sage/10 hover:text-sage"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="tap-target hidden items-center rounded-full bg-sage px-4 text-sm font-semibold text-ivory sm:inline-flex"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-full border border-sage/20 px-3 text-sm font-medium text-sage lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-sage/10 bg-ivory px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="grid gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target flex items-center rounded-xl px-3 text-base text-charcoal"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
