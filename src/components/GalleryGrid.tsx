"use client";

import { useEffect, useMemo, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryItem,
} from "@/lib/catalog";

export function GalleryGrid() {
  const [category, setCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = useMemo(() => {
    if (category === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {GALLERY_CATEGORIES.map((label) => {
          const selected = category === label;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`tap-target rounded-full px-4 text-sm font-medium ${
                selected
                  ? "bg-sage text-ivory"
                  : "border border-sage/20 bg-white text-charcoal"
              }`}
              onClick={() => setCategory(label)}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="group overflow-hidden rounded-3xl border border-sage/10 bg-white text-left"
            onClick={() => setActive(item)}
          >
            <div className="relative aspect-[4/5]">
              <SiteImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">
                {item.category}
              </p>
              <p className="mt-1 font-serif text-xl text-sage">{item.title}</p>
            </div>
          </button>
        ))}
      </div>
      {active ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-ivory"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/5] max-h-[70vh] sm:aspect-[5/4]">
              <SiteImage
                src={active.image}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-start justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">
                  {active.category}
                </p>
                <p className="font-serif text-2xl text-sage">{active.title}</p>
                <p className="mt-2 text-sm text-charcoal/70">
                  Royalty-free demonstration photograph. Press Escape or Close to
                  return to the gallery.
                </p>
              </div>
              <button
                type="button"
                className="tap-target rounded-full bg-sage px-4 text-sm font-semibold text-ivory"
                onClick={() => setActive(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
