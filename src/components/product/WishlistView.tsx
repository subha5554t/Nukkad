"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { PRODUCTS } from "@/data/products";

export function WishlistView() {
  const { ids, hydrated } = useWishlist();
  const products = ids
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter((product): product is (typeof PRODUCTS)[number] => Boolean(product));

  if (!hydrated) {
    return (
      <div
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
        aria-label="Loading wishlist"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="skeleton h-[360px] rounded-[14px] border border-line"
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-[20px] border border-line bg-white px-6 py-14 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-soft text-sale">
          <Heart className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-headline-sm text-ink">Your wishlist is waiting</h2>
        <p className="mx-auto mt-2 max-w-md text-body-sm text-muted">
          Tap the heart on any product to keep it here for later. Your saved items stay in this
          browser.
        </p>
        <Link
          href="/#best-sellers"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-label-lg text-white transition-colors hover:bg-primary-hover"
        >
          Explore best sellers
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-body-sm text-muted" aria-live="polite">
        <strong className="font-semibold text-ink">{products.length}</strong>{" "}
        {products.length === 1 ? "saved product" : "saved products"}
      </p>
      <ProductGrid products={products} animate={false} priorityCount={4} />
    </div>
  );
}
