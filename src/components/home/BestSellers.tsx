"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BEST_SELLER_PRODUCTS } from "@/data/products";
import type { ProductGroup, SortOption } from "@/types/commerce";

type BestSellerTab = "all" | ProductGroup;

const TABS: Array<{ id: BestSellerTab; label: string }> = [
  { id: "all", label: "All" },
  { id: "mobiles", label: "Mobiles" },
  { id: "fashion", label: "Fashion" },
  { id: "home", label: "Home" },
  { id: "beauty", label: "Beauty" },
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Popularity" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
  { value: "discount", label: "Biggest Discount" },
];

function sortProducts(products: typeof BEST_SELLER_PRODUCTS, sort: SortOption) {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "discount":
      return copy.sort(
        (a, b) =>
          (b.mrp - b.price) / Math.max(1, b.mrp) - (a.mrp - a.price) / Math.max(1, a.mrp),
      );
    case "featured":
    default:
      return copy.sort((a, b) => b.popularity - a.popularity);
  }
}

export function BestSellers() {
  const [tab, setTab] = useState<BestSellerTab>("all");
  const [sort, setSort] = useState<SortOption>("featured");

  const visible = useMemo(() => {
    const filtered =
      tab === "all"
        ? BEST_SELLER_PRODUCTS
        : BEST_SELLER_PRODUCTS.filter((product) => product.group === tab);
    return sortProducts(filtered, sort);
  }, [tab, sort]);

  return (
    <section id="best-sellers" aria-labelledby="bestsellers-heading" className="scroll-mt-[88px]">
      <SectionHeader
        id="bestsellers-heading"
        eyebrow="Trending now"
        title="Best sellers across Nukkad"
        description="What India is adding to its bags this week — filter by department or sort by what matters to you."
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter best sellers by department"
          className="no-scrollbar -mx-1 flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full bg-soft p-1"
        >
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-label-sm transition-colors sm:px-5 ${
                  active ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="bestseller-active-tab"
                    className="absolute inset-0 rounded-full bg-navy"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-caption text-muted tabular-nums">
            {visible.length} {visible.length === 1 ? "product" : "products"}
          </span>
          <div className="relative">
            <label htmlFor="bestseller-sort" className="sr-only">
              Sort best sellers
            </label>
            <select
              id="bestseller-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="h-10 cursor-pointer appearance-none rounded-full border border-line bg-white pr-9 pl-4 text-label-sm text-ink outline-none transition-colors focus:border-primary"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  Sort: {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, delay: Math.min(index, 6) * 0.025 }}
              className="h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
