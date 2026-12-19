"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import {
  ARRANGEMENT_CATEGORIES,
  ARRANGEMENTS,
  type ArrangementCategory,
} from "@/lib/catalog";

export function ShopCatalog() {
  const [category, setCategory] = useState<(typeof ARRANGEMENT_CATEGORIES)[number]>("All");

  const items = useMemo(() => {
    if (category === "All") return ARRANGEMENTS;
    return ARRANGEMENTS.filter((item) => item.category === category);
  }, [category]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Arrangement categories">
        {ARRANGEMENT_CATEGORIES.map((label) => {
          const active = category === label;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={active}
              className={`tap-target rounded-full px-4 text-sm font-medium transition ${
                active
                  ? "bg-sage text-ivory"
                  : "border border-sage/20 bg-white text-charcoal hover:border-sage/40"
              }`}
              onClick={() => setCategory(label)}
            >
              {label}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-charcoal/70">
        Showing {items.length} signature arrangement
        {items.length === 1 ? "" : "s"}
        {category !== "All" ? ` in ${category as ArrangementCategory}` : ""}.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-3xl border border-sage/10 bg-white shadow-sm"
          >
            <div className="relative aspect-[4/5] bg-sage/5">
              <SiteImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-3 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">
                {item.category}
              </p>
              <h2 className="font-serif text-2xl text-sage">{item.name}</h2>
              <p className="text-sm leading-6 text-charcoal/75">{item.description}</p>
              <p className="text-sm font-semibold text-charcoal">
                Sample / Placeholder price: {item.samplePrice}
              </p>
              <p className="text-xs text-charcoal/60">
                Pricing to be confirmed by the owner. This is not a live checkout.
              </p>
              <Link
                href="/custom-orders/"
                className="tap-target inline-flex items-center justify-center rounded-full bg-sage px-4 text-sm font-semibold text-ivory"
              >
                Inquire about this arrangement
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
