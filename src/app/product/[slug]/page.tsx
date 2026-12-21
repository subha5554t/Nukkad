import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Banknote,
  Check,
  ChevronRight,
  CreditCard,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import { ProductReviews } from "@/components/product/ProductReviews";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCategory } from "@/data/categories";
import {
  PRODUCTS,
  getProductBySlug,
  getProductsByCategory,
} from "@/data/products";
import { formatNumber } from "@/lib/format";
import type { Product } from "@/types/commerce";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const description = `${product.description.slice(0, 150)}${product.description.length > 150 ? "…" : ""}`;
  return {
    title: product.title,
    description,
    openGraph: {
      title: `${product.title} | Nukkad`,
      description,
      images: [{ url: product.image, alt: product.title }],
    },
  };
}

function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = getProductsByCategory(product.category).filter(
    (entry) => entry.id !== product.id,
  );
  const sameSubcategory = sameCategory.filter(
    (entry) => entry.subcategory === product.subcategory,
  );
  const rest = PRODUCTS.filter(
    (entry) =>
      entry.id !== product.id &&
      entry.category !== product.category &&
      entry.group === product.group,
  );
  const pool = [
    ...sameSubcategory,
    ...sameCategory.filter((entry) => entry.subcategory !== product.subcategory),
    ...rest,
    ...PRODUCTS.filter((entry) => entry.id !== product.id),
  ];
  const seen = new Set<string>();
  const related: Product[] = [];
  for (const entry of pool) {
    if (seen.has(entry.id)) continue;
    seen.add(entry.id);
    related.push(entry);
    if (related.length >= limit) break;
  }
  return related;
}

function offerLines(product: Product): Array<{
  icon: typeof Smartphone;
  title: string;
  detail: string;
}> {
  const lines: Array<{ icon: typeof Smartphone; title: string; detail: string }> = [
    {
      icon: Smartphone,
      title: "UPI cashback up to ₹100",
      detail: "On orders above ₹999 via any UPI app (sample offer)",
    },
    {
      icon: Banknote,
      title: "₹100 off your first order",
      detail: "New Nukkad shoppers, applied at checkout (sample offer)",
    },
  ];
  if (product.emiEligible) {
    lines.push({
      icon: CreditCard,
      title: "No-cost EMI available",
      detail: "3 and 6 month plans on major bank cards (sample offer)",
    });
  } else {
    lines.push({
      icon: CreditCard,
      title: "No-cost EMI on orders above ₹5,000",
      detail: "3 and 6 month plans on major bank cards (sample offer)",
    });
  }
  return lines;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);
  const offers = offerLines(product);

  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {category && (
          <>
            <Link
              href={`/category/${category.slug}`}
              className="transition-colors hover:text-primary"
            >
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </>
        )}
        <span className="line-clamp-1 font-semibold text-ink" aria-current="page">
          {product.title}
        </span>
      </nav>

      <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-8 xl:gap-10">
        <ProductGallery product={product} />
        <div className="self-start lg:sticky lg:top-[92px]">
          <ProductPurchasePanel key={product.id} product={product} />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-7">
        <section
          aria-labelledby="details-heading"
          className="rounded-[20px] border border-line bg-white p-5 sm:p-7"
        >
          <p className="text-label-sm tracking-[0.14em] text-primary uppercase">Good to know</p>
          <h2 id="details-heading" className="mt-1.5 text-headline-md text-ink">
            Product details
          </h2>
          <p className="mt-3 text-body-md text-muted text-pretty">{product.description}</p>

          <div className="mt-6 border-t border-line pt-5">
            <h3 className="text-title-lg text-ink">Highlights</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-body-sm text-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft text-primary">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-line pt-5">
            <h3 className="text-title-lg text-ink">Specifications</h3>
            <dl className="mt-3 overflow-hidden rounded-[14px] border border-line">
              {product.specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`grid grid-cols-[minmax(110px,0.38fr)_minmax(0,0.62fr)] gap-3 px-4 py-3 text-body-sm ${
                    index % 2 === 0 ? "bg-white" : "bg-page-bg"
                  }`}
                >
                  <dt className="font-semibold text-ink">{spec.label}</dt>
                  <dd className="text-muted">{spec.value}</dd>
                </div>
              ))}
              <div
                className={`grid grid-cols-[minmax(110px,0.38fr)_minmax(0,0.62fr)] gap-3 px-4 py-3 text-body-sm ${
                  product.specs.length % 2 === 0 ? "bg-white" : "bg-page-bg"
                }`}
              >
                <dt className="font-semibold text-ink">Customer rating</dt>
                <dd className="text-muted">
                  {product.rating.toFixed(1)} out of 5 · {formatNumber(product.reviewCount)} ratings
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="space-y-5">
          <section
            aria-labelledby="delivery-heading"
            className="rounded-[20px] border border-line bg-white p-5 sm:p-6"
          >
            <h2 id="delivery-heading" className="text-title-lg text-ink">
              Delivery &amp; services
            </h2>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-soft text-primary">
                  <Truck className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-label-sm font-bold text-ink">
                    {product.freeDeliveryEligible
                      ? "Free delivery eligible"
                      : "Flat ₹49 delivery · free above ₹499"}
                  </p>
                  <p className="mt-0.5 text-caption text-muted">
                    Delivered in 2–4 working days across 19,000+ pincodes.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-soft text-primary">
                  <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-label-sm font-bold text-ink">7-day easy returns</p>
                  <p className="mt-0.5 text-caption text-muted">
                    Free doorstep pickup for eligible items, no questions asked.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-soft text-primary">
                  <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-label-sm font-bold text-ink">Secure payments</p>
                  <p className="mt-0.5 text-caption text-muted">
                    UPI, RuPay, credit &amp; debit cards, net banking and Cash on Delivery.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-soft text-primary">
                  <BadgeCheck className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-label-sm font-bold text-ink">Genuine product promise</p>
                  <p className="mt-0.5 text-caption text-muted">
                    Sourced from {product.brand} authorised sellers · brand warranty where listed.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="offers-heading"
            className="rounded-[20px] border border-line bg-white p-5 sm:p-6"
          >
            <h2 id="offers-heading" className="text-title-lg text-ink">
              Available offers
            </h2>
            <ul className="mt-4 space-y-4">
              {offers.map((offer) => (
                <li key={offer.title} className="flex items-start gap-3">
                  <offer.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-label-sm font-bold text-ink">{offer.title}</p>
                    <p className="mt-0.5 text-caption text-muted">{offer.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 rounded-[12px] bg-page-bg p-3 text-caption text-muted">
              <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
              Offers shown here are illustrative and aren&apos;t auto-applied to your bag total.
            </p>
          </section>
        </div>
      </div>

      <div className="mt-12 sm:mt-16">
        <ProductReviews product={product} />
      </div>

      <div className="mt-12 sm:mt-16">
        <SectionHeader
          eyebrow="You may also like"
          title="Pairs well with your picks"
          description={`More genuine products from ${category?.name ?? "Nukkad"} and beyond.`}
          href={category ? `/category/${category.slug}` : "/deals"}
          linkLabel={category ? `View all ${category.name}` : "Explore deals"}
        />
        <ProductGrid products={related} priorityCount={0} />
      </div>
    </div>
  );
}
