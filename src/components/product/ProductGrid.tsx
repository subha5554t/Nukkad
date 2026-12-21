import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/commerce";

export function ProductGrid({
  products,
  className,
  priorityCount = 4,
  animate = true,
}: {
  products: Product[];
  className?: string;
  priorityCount?: number;
  animate?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6",
        className,
      )}
    >
      {products.map((product, index) => {
        const card = (
          <ProductCard product={product} priority={index < priorityCount} />
        );
        return animate ? (
          <Reveal key={product.id} delay={Math.min(index, 7) * 0.045} className="h-full">
            {card}
          </Reveal>
        ) : (
          <div key={product.id} className="h-full">
            {card}
          </div>
        );
      })}
    </div>
  );
}
