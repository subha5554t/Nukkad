"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/commerce";

export function ProductRail({
  products,
  className,
  ariaLabel = "Product carousel",
}: {
  products: Product[];
  className?: string;
  ariaLabel?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: true });

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    setEdges({
      left: rail.scrollLeft > 8,
      right: rail.scrollLeft < maxScroll - 8,
    });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateEdges();
    rail.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      rail.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges, products.length]);

  function scrollByDirection(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * Math.max(280, rail.clientWidth * 0.78),
      behavior: "smooth",
    });
  }

  return (
    <div className={cn("relative", className)}>
      <div
        ref={railRef}
        role="region"
        aria-label={ariaLabel}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pt-1 pb-3 lg:gap-5"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[236px] shrink-0 snap-start sm:w-[256px]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Scroll products left"
        onClick={() => scrollByDirection(-1)}
        disabled={!edges.left}
        className="absolute top-1/2 -left-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_8px_22px_rgba(11,27,77,0.16)] transition-[opacity,transform] hover:scale-105 hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-0 md:flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Scroll products right"
        onClick={() => scrollByDirection(1)}
        disabled={!edges.right}
        className="absolute top-1/2 -right-3 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_8px_22px_rgba(11,27,77,0.16)] transition-[opacity,transform] hover:scale-105 hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-0 md:flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
