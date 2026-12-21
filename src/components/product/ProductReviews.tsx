import { BadgeCheck } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatNumber } from "@/lib/format";
import type { Product, ProductReview } from "@/types/commerce";

function getDisplayReviews(product: Product): ProductReview[] {
  if (product.reviews && product.reviews.length > 0) return product.reviews;

  const lowerTitle = product.title.toLowerCase();
  return [
    {
      name: "Priya Sharma",
      city: "Pune",
      rating: 5,
      title: "Exactly as described",
      quote: `The ${lowerTitle} arrived well packed and matches the photos. Quality feels genuine for the price.`,
    },
    {
      name: "Rahul Verma",
      city: "Lucknow",
      rating: Math.max(4, Math.min(5, Math.round(product.rating))),
      title: "Good value for money",
      quote: `Using it daily for a few weeks now — this ${product.subcategory.toLowerCase()} from ${product.brand} has been reliable and a great deal at this price.`,
    },
    {
      name: "Ananya Das",
      city: "Guwahati",
      rating: 4,
      title: "Fast delivery, neat packaging",
      quote:
        "Delivery was two days early and the packaging was tidy. Would happily order from Nukkad again.",
    },
  ];
}

function initialsFor(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function distributionFor(rating: number): number[] {
  if (rating >= 4.7) return [74, 18, 5, 2, 1];
  if (rating >= 4.5) return [63, 24, 8, 3, 2];
  return [50, 28, 12, 6, 4];
}

export function ProductReviews({ product }: { product: Product }) {
  const reviews = getDisplayReviews(product);
  const distribution = distributionFor(product.rating);

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-[96px]">
      <SectionHeader
        id="reviews-heading"
        eyebrow="Verified reviews"
        title="What shoppers are saying"
        description={`Rated ${product.rating.toFixed(1)} out of 5 by ${formatNumber(product.reviewCount)} shoppers across India.`}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6">
        <div className="h-fit rounded-[18px] border border-line bg-white p-5">
          <div className="flex items-end gap-3">
            <p className="font-display text-[44px] leading-none font-extrabold tracking-[-0.03em] text-ink tabular-nums">
              {product.rating.toFixed(1)}
            </p>
            <div className="pb-0.5">
              <RatingStars rating={product.rating} size={16} />
              <p className="mt-1 text-caption text-muted tabular-nums">
                {formatNumber(product.reviewCount)} ratings
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2" aria-label="Rating distribution">
            {distribution.map((percent, index) => {
              const stars = 5 - index;
              return (
                <li key={stars} className="flex items-center gap-2.5 text-caption text-muted">
                  <span className="w-8 shrink-0 tabular-nums">{stars} star</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-soft">
                    <span
                      className="block h-full rounded-full bg-rating"
                      style={{ width: `${percent}%` }}
                    />
                  </span>
                  <span className="w-8 shrink-0 text-right tabular-nums">{percent}%</span>
                </li>
              );
            })}
          </ul>

          <p className="mt-5 flex items-start gap-2 rounded-[12px] bg-page-bg p-3 text-caption text-muted">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            Only shoppers with a delivered order can leave a review. Review counts in this demo are
            illustrative.
          </p>
        </div>

        <div className="grid content-start gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={`${review.name}-${review.title}`}
              className="flex h-full flex-col rounded-[18px] border border-line bg-white p-5 shadow-[0_1px_3px_rgba(11,27,77,0.05)]"
            >
              <div className="flex items-center gap-2.5">
                <RatingStars rating={review.rating} size={14} />
                <span className="text-caption font-semibold text-ink tabular-nums">
                  {review.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="mt-2.5 text-title-lg text-ink">{review.title}</h3>
              <p className="mt-1.5 flex-1 text-body-sm text-muted">“{review.quote}”</p>
              <div className="mt-4 flex items-center gap-2.5 border-t border-line pt-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-label-sm font-bold text-primary">
                  {initialsFor(review.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-label-sm font-semibold text-ink">{review.name}</p>
                  <p className="flex items-center gap-1 text-caption text-muted">
                    {review.city}
                    <span aria-hidden="true">·</span>
                    <BadgeCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    Verified buyer
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
