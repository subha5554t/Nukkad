import Link from "next/link";
import { Truck } from "lucide-react";

export function TopStrip() {
  return (
    <div className="bg-navy-deep text-white">
      <div className="container-nukkad flex h-9 items-center justify-between gap-4 text-caption">
        <p className="flex min-w-0 items-center gap-2 text-white/85">
          <Truck className="h-3.5 w-3.5 shrink-0 text-[#FFB060]" aria-hidden="true" />
          <span className="truncate">
            Free delivery above ₹499 <span className="mx-1 text-white/35">•</span> COD &amp; UPI
            <span className="hidden sm:inline">
              <span className="mx-1.5 text-white/35">•</span>7-day returns
            </span>
          </span>
        </p>
        <nav aria-label="Quick help" className="flex shrink-0 items-center gap-4">
          <Link href="/info/help" className="text-white/75 transition-colors hover:text-white">
            Help
          </Link>
          <Link
            href="/info/track-order"
            className="hidden text-white/75 transition-colors hover:text-white sm:inline"
          >
            Track order
          </Link>
        </nav>
      </div>
    </div>
  );
}
