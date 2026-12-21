"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/cn";
import { discountPercent, formatINR, formatNumber } from "@/lib/format";
import type { Product } from "@/types/commerce";

export function ProductCard({
  product,
  className,
  priority = false,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();

  const wishlisted = has(product.id);
  const off = discountPercent(product.price, product.mrp);
  const lowStock = product.stock <= 4;
  const defaultVariant = product.options[0]?.values[0];

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className={cn(
        "group relative flex h-full flex-col rounded-[14px] border border-line bg-white p-3 shadow-[0_1px_3px_rgba(11,27,77,0.06)] transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(11,27,77,0.13)]",
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-page-bg">
        <Link
          href={`/product/${product.slug}`}
          aria-label={product.title}
          className="absolute inset-0 z-[1] block"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 290px, (min-width: 768px) 25vw, 48vw"
            className={cn(
              "object-cover transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.04]",
              product.hoverImage && "group-hover:opacity-0",
            )}
          />
          {product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt=""
              fill
              sizes="(min-width: 1280px) 290px, (min-width: 768px) 25vw, 48vw"
              aria-hidden="true"
              className="object-cover opacity-0 transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-2.5 left-2.5 z-[2] flex flex-col items-start gap-1.5">
          {off > 0 && (
            <span className="rounded-full bg-sale px-2.5 py-1 text-[11px] leading-none font-bold text-white">
              {off}% off
            </span>
          )}
        </div>

        <GlassPanel
          as="button"
          type="button"
          tone="light"
          rounded="pill"
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          aria-pressed={wishlisted}
          onClick={() => toggle(product.id)}
          className="absolute top-2 right-2 z-[3] flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-sale"
        >
          <motion.span
            key={wishlisted ? "on" : "off"}
            initial={{ scale: 0.65 }}
            animate={{ scale: 1 }}
            whileTap={{ scale: 0.82 }}
            transition={{ type: "spring", stiffness: 520, damping: 15 }}
            className="flex"
          >
            <Heart
              className={cn("h-[18px] w-[18px]", wishlisted && "text-sale")}
              fill={wishlisted ? "currentColor" : "none"}
              strokeWidth={2}
              aria-hidden="true"
            />
          </motion.span>
        </GlassPanel>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <p className="mb-1 text-[11px] font-semibold tracking-[0.06em] text-muted uppercase">
          {product.brand}
        </p>
        <h3 className="text-title-md text-ink">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2 min-h-[42px] transition-colors hover:text-primary"
          >
            {product.title}
          </Link>
        </h3>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-[6px] bg-success px-1.5 py-0.5 text-[11px] leading-none font-bold text-white tabular-nums">
            {product.rating.toFixed(1)}
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor" aria-hidden="true">
              <path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5L6 .8Z" />
            </svg>
          </span>
          <span className="text-caption text-muted tabular-nums">
            ({formatNumber(product.reviewCount)})
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-display text-[19px] leading-none font-extrabold tracking-[-0.02em] text-ink tabular-nums">
            {formatINR(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-caption text-muted line-through tabular-nums">
              {formatINR(product.mrp)}
            </span>
          )}
          {off > 0 && (
            <span className="text-caption font-semibold text-success">{off}% off</span>
          )}
        </div>

        <p
          className={cn(
            "mt-2 flex items-center gap-1 text-caption",
            lowStock ? "font-semibold text-sale" : "text-success",
          )}
        >
          <span
            className={cn(
              "inline-block h-1.5 w-1.5 rounded-full",
              lowStock ? "bg-sale" : "bg-success",
            )}
            aria-hidden="true"
          />
          {lowStock ? `Only ${product.stock} left` : "In stock"}
          {product.freeDeliveryEligible && (
            <span className="font-normal text-muted">· Free delivery</span>
          )}
        </p>
      </div>

      <div className="mt-3">
        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          onClick={() =>
            addItem({ product, variant: defaultVariant, quantity: 1 })
          }
          aria-label={`Add to Cart: ${product.title}`}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-action px-3 text-label-lg font-bold text-ink transition-colors hover:bg-action-hover active:bg-action-pressed"
        >
          <ShoppingCart className="h-[18px] w-[18px]" aria-hidden="true" />
          Add to Cart
        </motion.button>
      </div>
    </motion.article>
  );
}
