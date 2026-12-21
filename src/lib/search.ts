import { PRODUCTS } from "@/data/products";
import type { CategorySlug, Product } from "@/types/commerce";

export function normalizeQuery(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function tokenizeQuery(query: string): string[] {
  return normalizeQuery(query)
    .split(" ")
    .filter((token) => token.length > 0);
}

function searchableText(product: Product): string {
  return normalizeQuery(
    [
      product.title,
      product.brand,
      product.category,
      product.subcategory,
      product.description,
      ...product.highlights,
      ...product.options.flatMap((option) => option.values),
    ].join(" "),
  );
}

export function searchProducts(
  query: string,
  category?: CategorySlug | "all",
  limit?: number,
): Product[] {
  const tokens = tokenizeQuery(query);
  const pool =
    category && category !== "all"
      ? PRODUCTS.filter((product) => product.category === category)
      : PRODUCTS;

  const matches =
    tokens.length === 0
      ? [...pool].sort((a, b) => b.popularity - a.popularity)
      : pool
          .map((product) => {
            const text = searchableText(product);
            let score = 0;
            for (const token of tokens) {
              const variants = [token];
              if (token.length > 3 && token.endsWith("s")) variants.push(token.slice(0, -1));
              if (token.length > 2 && !token.endsWith("s")) variants.push(`${token}s`);
              const matchedVariant = variants.find((variant) => text.includes(variant));
              if (!matchedVariant) return { product, score: -1 };
              if (normalizeQuery(product.title).includes(matchedVariant)) score += 4;
              if (normalizeQuery(product.brand).includes(matchedVariant)) score += 2;
              if (normalizeQuery(product.subcategory).includes(matchedVariant)) score += 2;
              score += 1;
            }
            return { product, score };
          })
          .filter((entry) => entry.score > 0)
          .sort((a, b) => b.score - a.score || b.product.popularity - a.product.popularity)
          .map((entry) => entry.product);

  if (limit && limit > 0) return matches.slice(0, limit);
  return matches;
}
