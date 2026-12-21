import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Tag } from "lucide-react";
import { CatalogExplorer } from "@/components/product/CatalogExplorer";
import { DealCountdown } from "@/components/ui/DealCountdown";
import { DEAL_PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Deals of the day",
  description:
    "Today's lowest prices on genuine mobiles, fashion, home essentials, beauty and more at Nukkad.",
};

export default function DealsPage() {
  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          Deals
        </span>
      </nav>

      <div className="mt-4 mb-7 flex flex-col gap-4 sm:mb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-label-sm tracking-[0.14em] text-sale uppercase">
            <Tag className="h-4 w-4" aria-hidden="true" />
            Limited-time deals
          </p>
          <h1 className="text-display-md mt-1.5 text-ink">Deals of the day</h1>
          <p className="mt-2.5 text-body-md text-muted">
            Genuine products at today&apos;s lowest prices. Fresh drops land at midnight — grab
            them while the timer is running.
          </p>
        </div>
        <div className="shrink-0">
          <DealCountdown />
        </div>
      </div>

      <CatalogExplorer
        key="deals-page"
        products={DEAL_PRODUCTS}
        emptyTitle="Deals are restocking"
        emptyDescription="Check back soon for fresh price drops."
      />
    </div>
  );
}
