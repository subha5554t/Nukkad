import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import {
  DISCOUNT_OPTIONS,
  EMPTY_FILTERS,
  PRICE_RANGES,
  RATING_OPTIONS,
  SORT_OPTIONS,
  countActiveFilters,
  filterProducts,
  matchesPriceRange,
  productDiscount,
  sortProductList,
  uniqueValues,
} from "@/lib/catalog";
import type { FilterState, Product } from "@/types/commerce";

function withFilters(patch: Partial<FilterState>): FilterState {
  return { ...EMPTY_FILTERS, ...patch };
}

describe("catalog configuration", () => {
  it("exposes sort, price, rating and discount choices", () => {
    expect(PRICE_RANGES.map((range) => range.id)).toEqual([
      "under-5000",
      "5000-20000",
      "above-20000",
    ]);
    expect(SORT_OPTIONS.map((option) => option.value)).toEqual([
      "featured",
      "price-asc",
      "price-desc",
      "rating",
      "discount",
    ]);
    expect(RATING_OPTIONS).toEqual([4.5, 4]);
    expect(DISCOUNT_OPTIONS).toEqual([25, 40]);
  });
});

describe("productDiscount and matchesPriceRange", () => {
  it("matches the shared discount calculation", () => {
    expect(productDiscount({ price: 1500, mrp: 2000 } as Product)).toBe(25);
    expect(productDiscount({ price: 2000, mrp: 2000 } as Product)).toBe(0);
    expect(productDiscount({ price: 2500, mrp: 2000 } as Product)).toBe(0);
    expect(productDiscount({ price: 100, mrp: 0 } as Product)).toBe(0);
  });

  it("applies inclusive boundaries correctly", () => {
    expect(matchesPriceRange({ price: 4999 } as Product, "under-5000")).toBe(true);
    expect(matchesPriceRange({ price: 5000 } as Product, "under-5000")).toBe(false);
    expect(matchesPriceRange({ price: 5000 } as Product, "5000-20000")).toBe(true);
    expect(matchesPriceRange({ price: 20000 } as Product, "5000-20000")).toBe(true);
    expect(matchesPriceRange({ price: 20001 } as Product, "above-20000")).toBe(true);
    expect(matchesPriceRange({ price: 20000 } as Product, "above-20000")).toBe(false);
    expect(matchesPriceRange({ price: 12345 } as Product, null)).toBe(true);
  });
});

describe("filterProducts", () => {
  it("returns every product with empty filters", () => {
    expect(filterProducts(PRODUCTS, EMPTY_FILTERS)).toHaveLength(PRODUCTS.length);
  });

  it("filters by subcategory and brand", () => {
    const subcategory = PRODUCTS[0].subcategory;
    const result = filterProducts(PRODUCTS, withFilters({ subcategories: [subcategory] }));
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.subcategory === subcategory)).toBe(true);

    const brand = PRODUCTS[0].brand;
    const byBrand = filterProducts(PRODUCTS, withFilters({ brands: [brand] }));
    expect(byBrand.length).toBeGreaterThan(0);
    expect(byBrand.every((product) => product.brand === brand)).toBe(true);
  });

  it("filters by price range, rating, discount, delivery and EMI", () => {
    for (const range of PRICE_RANGES) {
      const result = filterProducts(PRODUCTS, withFilters({ priceRange: range.id }));
      expect(result.every((product) => matchesPriceRange(product, range.id))).toBe(true);
    }

    const rated = filterProducts(PRODUCTS, withFilters({ minRating: 4.5 }));
    expect(rated.length).toBeGreaterThan(0);
    expect(rated.every((product) => product.rating >= 4.5)).toBe(true);

    const discounted = filterProducts(PRODUCTS, withFilters({ minDiscount: 40 }));
    expect(discounted.every((product) => productDiscount(product) >= 40)).toBe(true);

    const freeDelivery = filterProducts(PRODUCTS, withFilters({ freeDeliveryOnly: true }));
    expect(freeDelivery.length).toBeGreaterThan(0);
    expect(freeDelivery.every((product) => product.freeDeliveryEligible)).toBe(true);

    const emi = filterProducts(PRODUCTS, withFilters({ emiOnly: true }));
    expect(emi.length).toBeGreaterThan(0);
    expect(emi.every((product) => product.emiEligible)).toBe(true);
  });

  it("combines filters with AND semantics", () => {
    const combined = filterProducts(
      PRODUCTS,
      withFilters({ emiOnly: true, minRating: 4.5, priceRange: "above-20000" }),
    );
    expect(combined.every((product) => product.emiEligible)).toBe(true);
    expect(combined.every((product) => product.rating >= 4.5)).toBe(true);
    expect(combined.every((product) => product.price > 20000)).toBe(true);
  });
});

describe("sortProductList", () => {
  it("does not mutate the input array", () => {
    const input = PRODUCTS.slice(0, 6);
    const original = input.map((product) => product.id);
    sortProductList(input, "price-asc");
    expect(input.map((product) => product.id)).toEqual(original);
  });

  it("sorts by price, rating, discount and featured popularity", () => {
    const ascending = sortProductList(PRODUCTS, "price-asc");
    for (let index = 1; index < ascending.length; index += 1) {
      expect(ascending[index - 1].price).toBeLessThanOrEqual(ascending[index].price);
    }

    const descending = sortProductList(PRODUCTS, "price-desc");
    for (let index = 1; index < descending.length; index += 1) {
      expect(descending[index - 1].price).toBeGreaterThanOrEqual(descending[index].price);
    }

    const rating = sortProductList(PRODUCTS, "rating");
    for (let index = 1; index < rating.length; index += 1) {
      expect(rating[index - 1].rating).toBeGreaterThanOrEqual(rating[index].rating);
    }

    const discount = sortProductList(PRODUCTS, "discount");
    for (let index = 1; index < discount.length; index += 1) {
      expect(productDiscount(discount[index - 1])).toBeGreaterThanOrEqual(
        productDiscount(discount[index]),
      );
    }

    const featured = sortProductList(PRODUCTS, "featured");
    for (let index = 1; index < featured.length; index += 1) {
      expect(featured[index - 1].popularity).toBeGreaterThanOrEqual(featured[index].popularity);
    }
  });
});

describe("filter counts and unique values", () => {
  it("counts each active filter group", () => {
    expect(countActiveFilters(EMPTY_FILTERS)).toBe(0);
    expect(
      countActiveFilters({
        subcategories: ["Laptops", "Tablets"],
        brands: ["Volt"],
        priceRange: "under-5000",
        minRating: 4.5,
        minDiscount: 25,
        freeDeliveryOnly: true,
        emiOnly: true,
      }),
    ).toBe(8);
  });

  it("deduplicates and sorts values", () => {
    expect(uniqueValues(["Zeta", "Alpha", "Zeta", "beta"])).toEqual(["Alpha", "beta", "Zeta"]);
    expect(uniqueValues([])).toEqual([]);
  });
});
