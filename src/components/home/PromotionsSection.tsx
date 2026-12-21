import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PROMO_BANNERS } from "@/data/offers";

export function PromotionsSection() {
  return (
    <section aria-label="Featured promotions" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
      {PROMO_BANNERS.map((banner, index) => (
        <Reveal key={banner.id} delay={index * 0.08}>
          <Link
            href={banner.href}
            className="group relative flex min-h-[210px] flex-col justify-center overflow-hidden rounded-[24px] bg-navy p-6 text-white sm:min-h-[236px] sm:p-8"
          >
            <Image
              src={banner.image}
              alt={banner.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/15"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-[62%]">
              <p className="text-caption font-semibold text-white/80">{banner.eyebrow}</p>
              <h2 className="mt-2 text-[26px] leading-[1.12] font-extrabold tracking-[-0.02em] text-white sm:text-[30px]">
                {banner.title}
              </h2>
              <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-action px-5 text-label-lg font-bold text-ink transition-[background-color,transform] group-hover:bg-action-hover group-active:scale-[0.98]">
                Shop now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
