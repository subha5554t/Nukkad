"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { POPULAR_SEARCHES } from "@/data/offers";
import {
  DISCOUNT_OPTIONS,
  EMPTY_FILTERS,
  PRICE_RANGES,
  RATING_OPTIONS,
  SORT_OPTIONS,
  countActiveFilters,
  filterProducts,
  sortProductList,
  uniqueValues,
} from "@/lib/catalog";
import { cn } from "@/lib/cn";
import type { FilterState, PriceRangeId, Product, SortOption } from "@/types/commerce";

function FilterPanel({
  products,
  filters,
  onChange,
  idPrefix,
}: {
  products: Product[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
  idPrefix: string;
}) {
  const subcategories = useMemo(
    () => uniqueValues(products.map((product) => product.subcategory)),
    [products],
  );
  const brands = useMemo(() => uniqueValues(products.map((product) => product.brand)), [products]);

  function toggleList(key: "subcategories" | "brands", value: string) {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((entry) => entry !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  }

  return (
    <div className="space-y-6">
      {subcategories.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-label-sm tracking-[0.1em] text-ink uppercase">
            Sub-category
          </legend>
          <div className="space-y-2.5">
            {subcategories.map((subcategory) => {
              const checked = filters.subcategories.includes(subcategory);
              const count = products.filter((p) => p.subcategory === subcategory).length;
              return (
                <label
                  key={subcategory}
                  className="flex cursor-pointer items-center justify-between gap-2 text-body-sm text-muted transition-colors hover:text-ink"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleList("subcategories", subcategory)}
                      className="h-4 w-4 rounded border-line accent-[#2457F5]"
                    />
                    {subcategory}
                  </span>
                  <span className="text-caption text-muted tabular-nums">{count}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {brands.length > 1 && (
        <fieldset className="border-t border-line pt-5">
          <legend className="mb-3 text-label-sm tracking-[0.1em] text-ink uppercase">Brand</legend>
          <div className="space-y-2.5">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink"
              >
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleList("brands", brand)}
                  className="h-4 w-4 rounded border-line accent-[#2457F5]"
                />
                {brand}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-3 text-label-sm tracking-[0.1em] text-ink uppercase">
          Price range
        </legend>
        <div className="space-y-2.5">
          {[{ id: null, label: "All prices" }, ...PRICE_RANGES].map((range) => (
            <label
              key={range.id ?? "all"}
              className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink"
            >
              <input
                type="radio"
                name={`${idPrefix}-price`}
                checked={filters.priceRange === range.id}
                onChange={() =>
                  onChange({ ...filters, priceRange: range.id as PriceRangeId | null })
                }
                className="h-4 w-4 accent-[#2457F5]"
              />
              {range.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-3 text-label-sm tracking-[0.1em] text-ink uppercase">
          Customer rating
        </legend>
        <div className="space-y-2.5">
          <label className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink">
            <input
              type="radio"
              name={`${idPrefix}-rating`}
              checked={filters.minRating === null}
              onChange={() => onChange({ ...filters, minRating: null })}
              className="h-4 w-4 accent-[#2457F5]"
            />
            Any rating
          </label>
          {RATING_OPTIONS.map((rating) => (
            <label
              key={rating}
              className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink"
            >
              <input
                type="radio"
                name={`${idPrefix}-rating`}
                checked={filters.minRating === rating}
                onChange={() => onChange({ ...filters, minRating: rating })}
                className="h-4 w-4 accent-[#2457F5]"
              />
              {rating.toFixed(1)}★ &amp; above
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-3 text-label-sm tracking-[0.1em] text-ink uppercase">Discount</legend>
        <div className="space-y-2.5">
          <label className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink">
            <input
              type="radio"
              name={`${idPrefix}-discount`}
              checked={filters.minDiscount === null}
              onChange={() => onChange({ ...filters, minDiscount: null })}
              className="h-4 w-4 accent-[#2457F5]"
            />
            Any discount
          </label>
          {DISCOUNT_OPTIONS.map((discount) => (
            <label
              key={discount}
              className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink"
            >
              <input
                type="radio"
                name={`${idPrefix}-discount`}
                checked={filters.minDiscount === discount}
                onChange={() => onChange({ ...filters, minDiscount: discount })}
                className="h-4 w-4 accent-[#2457F5]"
              />
              {discount}% off or more
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-3 text-label-sm tracking-[0.1em] text-ink uppercase">
          Delivery &amp; trust
        </legend>
        <div className="space-y-2.5">
          <label className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink">
            <input
              type="checkbox"
              checked={filters.freeDeliveryOnly}
              onChange={() =>
                onChange({ ...filters, freeDeliveryOnly: !filters.freeDeliveryOnly })
              }
              className="h-4 w-4 rounded border-line accent-[#2457F5]"
            />
            Free delivery eligible
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-body-sm text-muted transition-colors hover:text-ink">
            <input
              type="checkbox"
              checked={filters.emiOnly}
              onChange={() => onChange({ ...filters, emiOnly: !filters.emiOnly })}
              className="h-4 w-4 rounded border-line accent-[#2457F5]"
            />
            No-cost EMI available
          </label>
        </div>
      </fieldset>
    </div>
  );
}

export function CatalogExplorer({
  products,
  emptyTitle = "No products found",
  emptyDescription = "Try a different search or explore one of our popular departments.",
}: {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const idPrefix = useId();
  const [filters, setFilters] = useState<FilterState>({ ...EMPTY_FILTERS });
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCount = countActiveFilters(filters);
  const results = useMemo(
    () => sortProductList(filterProducts(products, filters), sort),
    [products, filters, sort],
  );

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [mobileFiltersOpen]);

  const chips: Array<{ key: string; label: string; remove: () => void }> = [];
  filters.subcategories.forEach((subcategory) =>
    chips.push({
      key: `sub-${subcategory}`,
      label: subcategory,
      remove: () =>
        setFilters((current) => ({
          ...current,
          subcategories: current.subcategories.filter((entry) => entry !== subcategory),
        })),
    }),
  );
  filters.brands.forEach((brand) =>
    chips.push({
      key: `brand-${brand}`,
      label: brand,
      remove: () =>
        setFilters((current) => ({
          ...current,
          brands: current.brands.filter((entry) => entry !== brand),
        })),
    }),
  );
  if (filters.priceRange) {
    const label = PRICE_RANGES.find((range) => range.id === filters.priceRange)?.label;
    chips.push({
      key: "price",
      label: label ?? "Price",
      remove: () => setFilters((current) => ({ ...current, priceRange: null })),
    });
  }
  if (filters.minRating !== null) {
    chips.push({
      key: "rating",
      label: `${filters.minRating.toFixed(1)}★ & above`,
      remove: () => setFilters((current) => ({ ...current, minRating: null })),
    });
  }
  if (filters.minDiscount !== null) {
    chips.push({
      key: "discount",
      label: `${filters.minDiscount}% off or more`,
      remove: () => setFilters((current) => ({ ...current, minDiscount: null })),
    });
  }
  if (filters.freeDeliveryOnly) {
    chips.push({
      key: "free-delivery",
      label: "Free delivery",
      remove: () => setFilters((current) => ({ ...current, freeDeliveryOnly: false })),
    });
  }
  if (filters.emiOnly) {
    chips.push({
      key: "emi",
      label: "No-cost EMI",
      remove: () => setFilters((current) => ({ ...current, emiOnly: false })),
    });
  }

  if (products.length === 0) {
    return (
      <div className="rounded-[20px] border border-line bg-white px-6 py-12 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-soft text-primary">
          <SlidersHorizontal className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-headline-sm text-ink">{emptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-body-sm text-muted">{emptyDescription}</p>
        <div className="mx-auto mt-5 flex max-w-xl flex-wrap justify-center gap-2">
          {POPULAR_SEARCHES.map((item) => (
            <Link
              key={item.query}
              href={`/search?q=${encodeURIComponent(item.query)}`}
              className="rounded-full border border-line bg-white px-3.5 py-2 text-label-sm text-ink transition-colors hover:border-primary hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="/deals"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-label-lg text-white transition-colors hover:bg-primary-hover"
        >
          Explore today&apos;s deals
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body-sm text-muted" aria-live="polite">
          {activeCount > 0 ? (
            <>
              Showing <strong className="font-semibold text-ink">{results.length}</strong> of{" "}
              {products.length} products
            </>
          ) : (
            <>
              Showing <strong className="font-semibold text-ink">{results.length}</strong>{" "}
              {results.length === 1 ? "product" : "products"}
            </>
          )}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            aria-label={`Open filters${activeCount > 0 ? `, ${activeCount} active` : ""}`}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-label-sm text-ink transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-white tabular-nums">
                {activeCount}
              </span>
            )}
          </button>

          <div className="relative">
            <label htmlFor={`${idPrefix}-sort`} className="sr-only">
              Sort products
            </label>
            <select
              id={`${idPrefix}-sort`}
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-7">
        <aside className="hidden lg:block" aria-label="Product filters">
          <div className="sticky top-[92px] rounded-[16px] border border-line bg-white p-5">
            <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
              <h2 className="inline-flex items-center gap-2 text-title-lg text-ink">
                <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
                Filters
              </h2>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFilters({ ...EMPTY_FILTERS })}
                  className="text-label-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  Clear all
                </button>
              )}
            </div>
            <FilterPanel
              products={products}
              filters={filters}
              onChange={setFilters}
              idPrefix={`${idPrefix}-desktop`}
            />
          </div>
        </aside>

        <div className="min-w-0">
          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.remove}
                  aria-label={`Remove filter: ${chip.label}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-label-sm text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  {chip.label}
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setFilters({ ...EMPTY_FILTERS })}
                className="px-2 text-label-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                Clear all
              </button>
            </div>
          )}

          {results.length > 0 ? (
            <ProductGrid products={results} priorityCount={3} />
          ) : (
            <div className="rounded-[20px] border border-line bg-white px-6 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-soft text-primary">
                <SlidersHorizontal className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-headline-sm text-ink">No products match these filters</h2>
              <p className="mx-auto mt-2 max-w-sm text-body-sm text-muted">
                Try removing a filter or two to see more genuine products.
              </p>
              <button
                type="button"
                onClick={() => setFilters({ ...EMPTY_FILTERS })}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-label-lg text-white transition-colors hover:bg-primary-hover"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.button
              key="filter-backdrop"
              type="button"
              aria-label="Close filters"
              onClick={() => setMobileFiltersOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[75] bg-navy/50 lg:hidden"
            />
            <motion.aside
              key="filter-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Filter products"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 38 }}
              className="fixed inset-y-0 left-0 z-[76] flex w-[88vw] max-w-[360px] flex-col bg-white shadow-[18px_0_50px_rgba(11,27,77,0.2)] lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <h2 className="inline-flex items-center gap-2 text-title-lg text-ink">
                  Filters
                  {activeCount > 0 && (
                    <span className="rounded-full bg-soft px-2 py-0.5 text-caption font-semibold text-primary">
                      {activeCount}
                    </span>
                  )}
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-5">
                <FilterPanel
                  products={products}
                  filters={filters}
                  onChange={setFilters}
                  idPrefix={`${idPrefix}-mobile`}
                />
              </div>
              <div className="flex items-center gap-3 border-t border-line p-4">
                <button
                  type="button"
                  onClick={() => setFilters({ ...EMPTY_FILTERS })}
                  disabled={activeCount === 0}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-line text-label-lg text-ink transition-colors hover:bg-soft disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className={cn(
                    "inline-flex h-11 flex-[1.4] items-center justify-center rounded-full bg-primary px-4 text-label-lg font-bold text-white transition-colors hover:bg-primary-hover",
                  )}
                >
                  Show {results.length} {results.length === 1 ? "result" : "results"}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
