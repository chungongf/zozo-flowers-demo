import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Zozo Flowers Demo Concept",
  description:
    "Filterable gallery of royalty-free floral demonstration photography for the Zozo Flowers website concept.",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
        Gallery
      </p>
      <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
        Arrangements, bridal florals, and studio work
      </h1>
      <p className="mt-4 max-w-3xl leading-7 text-charcoal/80">
        Open any photograph for a closer look. Images are local royalty-free
        demonstration assets and do not represent Zozo Flowers&apos; actual
        inventory.
      </p>
      <div className="mt-8">
        <GalleryGrid />
      </div>
    </main>
  );
}
