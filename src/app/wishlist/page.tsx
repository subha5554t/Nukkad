import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { WishlistView } from "@/components/product/WishlistView";

export const metadata: Metadata = {
  title: "My wishlist",
  description: "Products you have saved for later at Nukkad.",
};

export default function WishlistPage() {
  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          Wishlist
        </span>
      </nav>

      <div className="mt-4 mb-7 max-w-2xl">
        <p className="text-label-sm tracking-[0.14em] text-primary uppercase">Saved for later</p>
        <h1 className="text-display-md mt-1.5 text-ink">My wishlist</h1>
        <p className="mt-2.5 text-body-md text-muted">
          Everything you have hearted, saved locally in your browser so it&apos;s here when
          you&apos;re ready.
        </p>
      </div>

      <WishlistView />
    </div>
  );
}
