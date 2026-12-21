import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CatalogExplorer } from "@/components/product/CatalogExplorer";
import { CATEGORY_MAP } from "@/data/categories";
import { searchProducts } from "@/lib/search";
import type { CategorySlug } from "@/types/commerce";

type SearchPageParams = {
  q?: string | string[];
  category?: string | string[];
};

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchPageParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const q = firstValue(params.q).trim();
  return {
    title: q ? `Search results for “${q}”` : "Search",
    description: "Search genuine mobiles, fashion, home essentials, beauty and grocery at Nukkad.",
  };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchPageParams>;
}) {
  const params = await searchParams;
  const q = firstValue(params.q).trim().slice(0, 80);
  const rawCategory = firstValue(params.category);
  const category =
    rawCategory && rawCategory in CATEGORY_MAP ? (rawCategory as CategorySlug) : undefined;

  const results = q
    ? searchProducts(q, category ?? "all")
    : category
      ? searchProducts("", category, undefined)
      : searchProducts("", "all");

  const categoryName = category ? CATEGORY_MAP[category].name : undefined;
  const heading = q ? `Search results for “${q}”` : categoryName ? categoryName : "Search Nukkad";
  const description = q
    ? `Verified products matching “${q}”${categoryName ? ` in ${categoryName}` : ""}, with honest prices and fast delivery.`
    : "Explore products across mobiles, fashion, home, beauty, grocery and more.";

  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          Search
        </span>
      </nav>

      <div className="mt-4 mb-7 max-w-3xl">
        <p className="text-label-sm tracking-[0.14em] text-primary uppercase">Find your everyday</p>
        <h1 className="text-display-md mt-1.5 text-ink text-balance">{heading}</h1>
        <p className="mt-2.5 text-body-md text-muted">{description}</p>
      </div>

      <CatalogExplorer
        key={`${q}-${category ?? "all"}`}
        products={results}
        emptyTitle={q ? `No products found for “${q}”` : "No products found"}
        emptyDescription="Check the spelling, try a broader term, or pick one of the popular searches below."
      />
    </div>
  );
}
