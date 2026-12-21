import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { ProductRail } from "@/components/product/ProductRail";
import { DealCountdown } from "@/components/ui/DealCountdown";
import { DEAL_PRODUCTS } from "@/data/products";

export function DealsSection() {
  return (
    <section
      id="deals"
      aria-labelledby="deals-heading"
      className="scroll-mt-[88px] rounded-[24px] border border-line bg-gradient-to-br from-soft via-white to-white p-4 sm:p-6 lg:p-7"
    >
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 inline-flex items-center gap-1.5 text-label-sm tracking-[0.12em] text-sale uppercase">
            <Tag className="h-4 w-4" aria-hidden="true" />
            Limited-time deals
          </p>
          <h2 id="deals-heading" className="text-headline-lg text-ink">
            Deals of the day
          </h2>
          <p className="mt-1.5 max-w-xl text-body-sm text-muted">
            Real price drops on everyday favourites, refreshed daily. When the timer resets, so do
            the prices.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <DealCountdown />
          <Link
            href="/deals"
            className="inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-hover"
          >
            All deals
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <ProductRail products={DEAL_PRODUCTS} ariaLabel="Today's deals" />
    </section>
  );
}
