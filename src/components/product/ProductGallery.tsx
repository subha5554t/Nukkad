"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Heart,
  Image as ImageIcon,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { ProductViewer3D } from "@/components/three/ProductViewer3D";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/cn";
import { discountPercent } from "@/lib/format";
import type { Product } from "@/types/commerce";

type ViewMode = "photos" | "3d";

export function ProductGallery({ product }: { product: Product }) {
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const [mode, setMode] = useState<ViewMode>("photos");
  const [activeIndex, setActiveIndex] = useState(0);
  const { has, toggle } = useWishlist();

  const wishlisted = has(product.id);
  const off = discountPercent(product.price, product.mrp);
  const activeImage = gallery[activeIndex] ?? product.image;
  const lowStock = product.stock <= 4;

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + gallery.length) % gallery.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % gallery.length);
  }

  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="group"
          aria-label="Product view mode"
          className="inline-flex rounded-full border border-line bg-white p-1 shadow-[0_2px_8px_rgba(11,27,77,0.05)]"
        >
          <button
            type="button"
            aria-pressed={mode === "photos"}
            onClick={() => setMode("photos")}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-label-sm transition-colors",
              mode === "photos" ? "bg-navy text-white" : "text-muted hover:text-ink",
            )}
          >
            <ImageIcon className="h-4 w-4" aria-hidden="true" />
            Photos
          </button>
          <button
            type="button"
            aria-pressed={mode === "3d"}
            onClick={() => setMode("3d")}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-label-sm transition-colors",
              mode === "3d" ? "bg-navy text-white" : "text-muted hover:text-ink",
            )}
          >
            <Box className="h-4 w-4" aria-hidden="true" />
            3D View
          </button>
        </div>
        <p className="hidden items-center gap-1.5 text-caption text-muted sm:inline-flex">
          <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
          100% genuine · 7-day returns
        </p>
      </div>

      <div className="relative aspect-[4/4] w-full overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_10px_34px_rgba(11,27,77,0.07)]">
        {mode === "photos" ? (
          <>
            <div className="absolute inset-0 bg-page-bg">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeImage}
                    alt={`${product.title} — image ${activeIndex + 1} of ${gallery.length}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pointer-events-none absolute top-4 left-4 z-10 flex flex-col items-start gap-2">
              {off > 0 && (
                <span className="rounded-full bg-sale px-3 py-1.5 text-label-sm font-bold text-white">
                  {off}% off
                </span>
              )}
              {lowStock && (
                <span className="rounded-full bg-white/95 px-3 py-1.5 text-label-sm font-bold text-sale shadow-[0_4px_12px_rgba(11,27,77,0.12)]">
                  Only {product.stock} left
                </span>
              )}
            </div>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_6px_18px_rgba(11,27,77,0.14)] transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_6px_18px_rgba(11,27,77,0.14)] transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-navy/80 px-3 py-1 text-caption font-semibold text-white tabular-nums">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </>
            )}
          </>
        ) : (
          <div className="absolute inset-0 p-4 sm:p-5">
            <ProductViewer3D
              type={product.model3d}
              image={product.image}
              title={product.title}
              accentColor={product.customizerTemplate === "apparel" ? "#FF9A3D" : "#FFB067"}
            />
          </div>
        )}

        <GlassPanel
          as="button"
          type="button"
          tone="light"
          rounded="pill"
          aria-label={
            wishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          aria-pressed={wishlisted}
          onClick={() => toggle(product.id)}
          className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-sale"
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
              className={cn("h-5 w-5", wishlisted && "text-sale")}
              fill={wishlisted ? "currentColor" : "none"}
              strokeWidth={2}
              aria-hidden="true"
            />
          </motion.span>
        </GlassPanel>
      </div>

      {mode === "photos" && gallery.length > 1 && (
        <div
          className="mt-4 flex flex-wrap items-center gap-3"
          role="group"
          aria-label={`${product.title} photo thumbnails`}
        >
          {gallery.map((image, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={image}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${gallery.length}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "relative h-[76px] w-[76px] overflow-hidden rounded-[12px] border-2 bg-white transition-[border-color,transform] hover:scale-[1.03]",
                  active ? "border-primary" : "border-line hover:border-primary/50",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="76px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
