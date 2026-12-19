import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop Arrangements | Zozo Flowers Demo Concept",
  description:
    "Browse sample signature floral arrangements for Zozo Flowers in East Orlando. Sample placeholder pricing, to be confirmed by the owner.",
};

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">
        Shop arrangements
      </p>
      <h1 className="mt-2 font-serif text-4xl text-sage sm:text-5xl">
        Signature studio arrangements
      </h1>
      <p className="mt-4 max-w-3xl leading-7 text-charcoal/80">
        Filter romantic, bright seasonal, sympathy, tropical Florida, and
        everyday studio designs. Every price on this page is a{" "}
        <strong>Sample / Placeholder</strong> to be confirmed by the owner.
        Photographs are royalty-free demonstration images.
      </p>
      <div className="mt-8">
        <ShopCatalog />
      </div>
    </main>
  );
}
