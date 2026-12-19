import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="font-serif text-4xl text-sage">Page not found</h1>
      <p className="mt-4 text-charcoal/75">
        That route is not part of this demonstration concept.
      </p>
      <Link
        href="/"
        className="tap-target mt-6 inline-flex items-center justify-center rounded-full bg-sage px-5 text-sm font-semibold text-ivory"
      >
        Return home
      </Link>
    </main>
  );
}
