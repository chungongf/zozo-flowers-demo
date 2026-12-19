export function DemoBanner() {
  return (
    <div className="border-b border-sage/15 bg-sage text-ivory">
      <p className="mx-auto max-w-6xl px-4 py-2.5 text-center text-sm leading-6 sm:text-[0.95rem]">
        <span className="font-semibold tracking-wide">
          Independent Website Demonstration Concept
        </span>
        <span className="hidden sm:inline">
          {" "}
          — prepared by Albert Funwi&apos;s website development agency for
          demonstration purposes only. This is not the official website of Zozo
          Flowers.
        </span>
        <span className="sm:hidden">
          {" "}
          — not the official Zozo Flowers website.
        </span>
      </p>
    </div>
  );
}
