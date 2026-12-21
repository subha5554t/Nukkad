import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getProductsByIds } from "@/data/products";
import type { ShowcaseBlock } from "@/types/commerce";

export function ShowcaseSection({ block }: { block: ShowcaseBlock }) {
  const products = getProductsByIds(block.productIds);
  const headingId = `${block.id}-heading`;

  return (
    <section id={block.id} aria-labelledby={headingId} className="scroll-mt-[88px]">
      <SectionHeader
        id={headingId}
        eyebrow={block.eyebrow}
        title={block.title}
        href={block.href}
        linkLabel="View all"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        <Reveal className="sm:col-span-2 lg:col-span-3">
          <Link
            href={block.href}
            className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[16px] bg-navy p-5 text-white sm:min-h-[360px] lg:h-full lg:min-h-[420px]"
          >
            <Image
              src={block.featureImage}
              alt={block.featureAlt}
              fill
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 100vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/5"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <p className="text-caption font-semibold text-white/80">{block.eyebrow}</p>
              <h3 className="mt-1.5 text-[24px] leading-[1.15] font-extrabold tracking-[-0.02em] text-white">
                {block.featureTitle}
              </h3>
              <p className="mt-1.5 text-body-sm text-white/80">{block.featureSubtitle}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-label-lg text-white">
                Explore now
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </Reveal>

        {products.map((product, index) => (
          <Reveal
            key={product.id}
            delay={Math.min(index + 1, 7) * 0.04}
            className="h-full lg:col-span-3"
          >
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
