import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight } from "lucide-react";
import { CatalogExplorer } from "@/components/product/CatalogExplorer";
import { CATEGORIES, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Category not found" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          {category.name}
        </span>
      </nav>

      <div className="mt-4 mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-label-sm tracking-[0.14em] text-primary uppercase">Department</p>
          <h1 className="text-display-md mt-1.5 text-ink">{category.name}</h1>
          <p className="mt-2.5 text-body-md text-muted">{category.description}</p>
        </div>
        <p className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-label-sm text-muted">
          <BadgeCheck className="h-4 w-4 text-success" aria-hidden="true" />
          <span>
            <strong className="font-bold text-ink">{products.length}</strong> verified products ·
            genuine warranty
          </span>
        </p>
      </div>

      <CatalogExplorer
        key={slug}
        products={products}
        emptyTitle={`No products in ${category.name} yet`}
        emptyDescription="Our shelves are being restocked. Explore today's deals in the meantime."
      />
    </div>
  );
}
