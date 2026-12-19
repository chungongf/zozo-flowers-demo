import Link from "next/link";
import { BUSINESS } from "@/lib/site";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-sage/15 bg-ivory/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="tap-target inline-flex items-center justify-center rounded-full bg-sage px-3 text-sm font-semibold text-ivory"
        >
          Call {BUSINESS.phoneDisplay}
        </a>
        <Link
          href="/custom-orders/"
          className="tap-target inline-flex items-center justify-center rounded-full bg-rose px-3 text-sm font-semibold text-ivory"
        >
          Order Inquiry
        </Link>
      </div>
    </div>
  );
}
