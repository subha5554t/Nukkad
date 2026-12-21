import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { normalizeQuery, searchProducts, tokenizeQuery } from "@/lib/search";

describe("normalizeQuery and tokenizeQuery", () => {
  it("trims, lowercases and collapses whitespace", () => {
    expect(normalizeQuery("  Noise   Cancelling  ")).toBe("noise cancelling");
    expect(tokenizeQuery("  Silk   Saree ")).toEqual(["silk", "saree"]);
    expect(tokenizeQuery("   ")).toEqual([]);
  });
});

describe("searchProducts", () => {
  it("returns products ordered by popularity for an empty query", () => {
    const results = searchProducts("");
    expect(results).toHaveLength(PRODUCTS.length);
    for (let index = 1; index < results.length; index += 1) {
      expect(results[index - 1].popularity).toBeGreaterThanOrEqual(results[index].popularity);
    }
  });

  it("finds products by title keywords", () => {
    const results = searchProducts("headphones");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((product) => /headphone/i.test(product.title))).toBe(true);
    expect(results.every((product) => product.category === "mobiles")).toBe(true);
  });

  it("supports plural and singular matching across tokens", () => {
    const plural = searchProducts("sneakers");
    const singular = searchProducts("sneaker");
    expect(plural.length).toBeGreaterThan(0);
    expect(plural.map((product) => product.id)).toEqual(singular.map((product) => product.id));
  });

  it("requires every token to match", () => {
    const results = searchProducts("noise cancelling");
    expect(results.length).toBeGreaterThan(0);
    expect(results.map((product) => product.slug)).toContain(
      "wireless-noise-cancelling-headphones",
    );
    expect(searchProducts("headphones basmati")).toEqual([]);
  });

  it("scopes results to a category when provided", () => {
    const all = searchProducts("cotton");
    const fashionOnly = searchProducts("cotton", "fashion");
    expect(fashionOnly.length).toBeGreaterThan(0);
    expect(fashionOnly.every((product) => product.category === "fashion")).toBe(true);
    expect(fashionOnly.length).toBeLessThanOrEqual(all.length);
  });

  it("returns empty results for unknown terms and applies a limit", () => {
    expect(searchProducts("zzzz-not-a-product")).toEqual([]);
    expect(searchProducts("", "all", 3)).toHaveLength(3);
    expect(searchProducts("", "grocery", 2)).toHaveLength(2);
    expect(searchProducts("", "grocery", 2).every((product) => product.category === "grocery")).toBe(
      true,
    );
  });
});
