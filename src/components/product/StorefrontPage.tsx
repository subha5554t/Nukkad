import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, BadgeCheck, ChevronRight, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCategory, STOREFRONT_MAP, STOREFRONTS } from "@/data/categories";
import { getProductsByCategory, getProductsByIds, PRODUCT_MAP } from "@/data/products";
import type { StorefrontSlug } from "@/types/commerce";

const STORE_HIGHLIGHTS: Record<
  StorefrontSlug,
  Array<{ title: string; body: string; icon: "spark" | "shield" | "return" }>
> = {
  grocery: [
    {
      title: "Packaged for freshness",
      body: "Aged basmati, cold-pressed oils and Assam tea packed in resealable pouches.",
      icon: "spark",
    },
    {
      title: "Everyday prices",
      body: "Staples priced for monthly stock-ups, not just special occasions.",
      icon: "shield",
    },
    {
      title: "Doorstep delivery",
      body: "Free delivery above ₹499 across 19,000+ pincodes.",
      icon: "return",
    },
  ],
  beauty: [
    {
      title: "Authorised formulas",
      body: "Batch-verified products with clear manufacturing and expiry dates.",
      icon: "shield",
    },
    {
      title: "Skin-first actives",
      body: "Dermat-tested vitamin C, sunscreen and ceramide barrier essentials.",
      icon: "spark",
    },
    {
      title: "Easy 7-day returns",
      body: "Unopened products can be returned within seven days of delivery.",
      icon: "return",
    },
  ],
  kitchen: [
    {
      title: "Built for Indian cooking",
      body: "Tri-ply, stoneware and borosilicate essentials tested on daily flames.",
      icon: "spark",
    },
    {
      title: "Safe packaging",
      body: "Shock-proof honeycomb packing for every breakable item.",
      icon: "shield",
    },
    {
      title: "Damage-free replacement",
      body: "Breakage in transit? We replace it without the paperwork.",
      icon: "return",
    },
  ],
  fashion: [
    {
      title: "Breathable fabrics",
      body: "Combed cottons, stretch denim and easy-care blends for Indian weather.",
      icon: "spark",
    },
    {
      title: "True to size",
      body: "Clear fit notes on every product and a size guide that makes sense.",
      icon: "shield",
    },
    {
      title: "Easy 7-day exchange",
      body: "Doorstep pickup for size swaps within seven days — no phone calls.",
      icon: "return",
    },
  ],
};

const HIGHLIGHT_ICONS = {
  spark: Sparkles,
  shield: ShieldCheck,
  return: RotateCcw,
};

const CROSS_SELL: Record<StorefrontSlug, string[]> = {
  grocery: [
    "tri-ply-stainless-steel-kadhai-2-5l",
    "borosilicate-glass-jars-set-of-4",
    "extra-grip-yoga-mat-8mm",
    "aura-insulated-sports-bottle-1l",
  ],
  beauty: [
    "daily-hydration-skincare-duo",
    "cordless-beard-hair-trimmer",
    "yoga-mat-6mm",
    "extra-grip-yoga-mat-8mm",
  ],
  kitchen: [
    "750w-mixer-grinder",
    "premium-basmati-rice-5kg",
    "assam-ctc-loose-leaf-tea-500g",
    "kachi-ghani-mustard-oil-1l",
  ],
  fashion: [
    "mens-slim-fit-stretch-denim-jeans",
    "polarised-uv400-sunglasses",
    "water-resistant-laptop-backpack",
    "amoled-calling-smartwatch",
  ],
};

export function getStorefrontMetadata(slug: StorefrontSlug): Metadata {
  const storefront = STOREFRONT_MAP[slug];
  return {
    title: storefront.navLabel,
    description: storefront.description,
  };
}

export function StorefrontPage({ slug }: { slug: StorefrontSlug }) {
  const storefront = STOREFRONT_MAP[slug];
  const category = getCategory(storefront.category);
  const featured = getProductsByIds(storefront.productIds);
  const featuredIds = new Set(featured.map((product) => product.id));

  const moreFromCategory = getProductsByCategory(storefront.category).filter(
    (product) => !featuredIds.has(product.id),
  );
  const youMayLike = Array.from(
    new Set([...moreFromCategory.map((product) => product.id), ...CROSS_SELL[slug]]),
  )
    .filter((id) => !featuredIds.has(id))
    .map((id) => PRODUCT_MAP[id])
    .filter(Boolean)
    .slice(0, 4);

  const highlights = STORE_HIGHLIGHTS[slug];

  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          {storefront.name}
        </span>
      </nav>

      <section
        aria-labelledby="storefront-title"
        className="mt-4 grid grid-cols-1 overflow-hidden rounded-[24px] border border-line bg-white lg:grid-cols-[1.04fr_0.96fr]"
      >
        <div className="hero-mesh relative order-last flex flex-col justify-center overflow-hidden p-6 text-white sm:p-9 lg:order-first lg:p-10 xl:p-12">
          <div
            className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-primary/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-label-sm text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-action" aria-hidden="true" />
              {storefront.eyebrow}
            </p>
            <h1
              id="storefront-title"
              className="mt-4 max-w-[560px] text-display-md text-white text-balance"
            >
              {storefront.title}
            </h1>
            <p className="mt-4 max-w-[500px] text-body-md text-white/82 text-pretty">
              {storefront.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#storefront-products"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-label-lg font-bold text-ink transition-[background-color,transform] hover:bg-action-hover active:scale-[0.97] active:bg-action-pressed"
              >
                Shop now
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-label-sm text-white/85">
                <BadgeCheck className="h-4 w-4 text-[#8FE3C0]" aria-hidden="true" />
                {storefront.trustLabel}
              </span>
            </div>
            {category && (
              <p className="mt-5 text-caption text-white/65">
                A Nukkad storefront · Part of {category.name}
              </p>
            )}
          </div>
        </div>

        <div className="relative order-first min-h-[210px] sm:min-h-[280px] lg:order-last lg:min-h-[390px]">
          <Image
            src={storefront.image}
            alt={storefront.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section
        aria-label="Storefront promises"
        className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-6"
      >
        {highlights.map((highlight, index) => {
          const Icon = HIGHLIGHT_ICONS[highlight.icon];
          return (
            <Reveal key={highlight.title} delay={index * 0.06}>
              <div className="flex h-full items-start gap-3.5 rounded-[16px] border border-line bg-white p-4 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-title-lg text-ink">{highlight.title}</h2>
                  <p className="mt-1 text-body-sm text-muted">{highlight.body}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section id="storefront-products" aria-labelledby="storefront-products-heading" className="mt-12 scroll-mt-[88px] sm:mt-16">
        <SectionHeader
          id="storefront-products-heading"
          eyebrow={storefront.eyebrow}
          title={storefront.sectionTitle}
          description={storefront.description}
          href={`/category/${storefront.category}`}
          linkLabel="View department"
        />
        <ProductGrid products={featured} priorityCount={4} />
      </section>

      {youMayLike.length > 0 && (
        <section aria-labelledby="storefront-more-heading" className="mt-12 sm:mt-16">
          <SectionHeader
            id="storefront-more-heading"
            eyebrow="Handpicked for you"
            title="You may also like"
            href="/deals"
            linkLabel="See all deals"
          />
          <ProductGrid products={youMayLike} />
        </section>
      )}

      <section
        aria-label="Other Nukkad storefronts"
        className="mt-12 rounded-[24px] bg-soft p-5 sm:mt-16 sm:p-7"
      >
        <div className="flex flex-col gap-1.5">
          <p className="text-label-sm tracking-[0.12em] text-primary uppercase">More storefronts</p>
          <h2 className="text-headline-sm text-ink">Explore another aisle of the nukkad</h2>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STOREFRONTS.filter((entry) => entry.slug !== slug).map((entry) => (
            <Link
              key={entry.slug}
              href={`/${entry.slug}`}
              className="group flex items-center justify-between gap-3 rounded-[14px] border border-white/70 bg-white px-4 py-4 transition-shadow hover:shadow-[0_10px_26px_rgba(11,27,77,0.1)]"
            >
              <span>
                <span className="block text-title-md text-ink transition-colors group-hover:text-primary">
                  {entry.name.replace("Nukkad ", "")}
                </span>
                <span className="mt-0.5 block text-caption text-muted">{entry.eyebrow}</span>
              </span>
              <ChevronRight
                className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
