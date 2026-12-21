import type {
  FilterState,
  PriceRangeId,
  Product,
  SortOption,
} from "@/types/commerce";

export const EMPTY_FILTERS: FilterState = {
  subcategories: [],
  brands: [],
  priceRange: null,
  minRating: null,
  minDiscount: null,
  freeDeliveryOnly: false,
  emiOnly: false,
};

export const PRICE_RANGES: Array<{ id: PriceRangeId; label: string }> = [
  { id: "under-5000", label: "Under ₹5,000" },
  { id: "5000-20000", label: "₹5,000 – ₹20,000" },
  { id: "above-20000", label: "Above ₹20,000" },
];

export const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
  { value: "discount", label: "Biggest Discount" },
];

export const RATING_OPTIONS = [4.5, 4] as const;
export const DISCOUNT_OPTIONS = [25, 40] as const;

export function productDiscount(product: Product): number {
  if (product.mrp <= 0 || product.price >= product.mrp) return 0;
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

export function matchesPriceRange(product: Product, range: PriceRangeId | null): boolean {
  if (!range) return true;
  if (range === "under-5000") return product.price < 5000;
  if (range === "5000-20000") return product.price >= 5000 && product.price <= 20000;
  return product.price > 20000;
}

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  return products.filter((product) => {
    if (
      filters.subcategories.length > 0 &&
      !filters.subcategories.includes(product.subcategory)
    ) {
      return false;
    }
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }
    if (!matchesPriceRange(product, filters.priceRange)) return false;
    if (filters.minRating !== null && product.rating < filters.minRating) return false;
    if (filters.minDiscount !== null && productDiscount(product) < filters.minDiscount) {
      return false;
    }
    if (filters.freeDeliveryOnly && !product.freeDeliveryEligible) return false;
    if (filters.emiOnly && !product.emiEligible) return false;
    return true;
  });
}

export function sortProductList(products: Product[], sort: SortOption): Product[] {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price || b.popularity - a.popularity);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price || b.popularity - a.popularity);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "discount":
      return copy.sort((a, b) => productDiscount(b) - productDiscount(a));
    case "featured":
    default:
      return copy.sort((a, b) => b.popularity - a.popularity);
  }
}

export function countActiveFilters(filters: FilterState): number {
  return (
    filters.subcategories.length +
    filters.brands.length +
    (filters.priceRange ? 1 : 0) +
    (filters.minRating !== null ? 1 : 0) +
    (filters.minDiscount !== null ? 1 : 0) +
    (filters.freeDeliveryOnly ? 1 : 0) +
    (filters.emiOnly ? 1 : 0)
  );
}

export function uniqueValues(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}
