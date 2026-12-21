import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroProductStage3D } from "@/components/three/HeroProductStage3D";

const HERO_PROMOS = [
  {
    id: "mobiles-promo",
    eyebrow: "Everyday 5G smartphones",
    title: "Mobiles from ₹8,999",
    href: "/category/mobiles",
    image: "/images/banner-mobiles.webp",
    alt: "5G smartphone lineup on a warm orange backdrop",
  },
  {
    id: "beauty-promo",
    eyebrow: "Gentle, proven skincare",
    title: "Beauty under ₹499",
    href: "/beauty",
    image: "/images/banner-beauty.webp",
    alt: "Skincare serum and sunscreen on a stone ledge",
  },
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_404px]"
    >
      <div className="hero-mesh relative isolate overflow-hidden rounded-[24px] px-5 py-7 text-white sm:px-8 sm:py-9 lg:min-h-[492px] lg:px-10 lg:py-10">
        <div
          className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-action/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-8 right-8 hidden h-[380px] w-[380px] rounded-full border border-white/10 xl:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-16 right-16 hidden h-[320px] w-[320px] rounded-full border border-dashed border-white/12 xl:block"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_390px] xl:gap-5">
          <div className="max-w-[520px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-label-sm text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-action" aria-hidden="true" />
              New season sale
            </span>
            <h1
              id="hero-title"
              className="text-display-lg mt-4 text-white text-balance"
            >
              Everything you need, from your nukkad.
            </h1>
            <p className="mt-4 max-w-[420px] text-body-md text-white/82 text-pretty">
              Genuine products, fast delivery and easy returns across India — from mobiles and
              fashion to your monthly pantry.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#deals"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-label-lg font-bold text-ink transition-[background-color,transform] hover:bg-action-hover active:scale-[0.97] active:bg-action-pressed"
              >
                Shop now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/deals"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-label-lg text-white transition-colors hover:border-white hover:bg-white/10"
              >
                View deals
              </Link>
            </div>

            <p className="mt-5 text-caption text-white/65">
              UPI, cards &amp; Cash on Delivery · Free delivery above ₹499
            </p>
          </div>

          <HeroProductStage3D />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-6">
        {HERO_PROMOS.map((promo) => (
          <Link
            key={promo.id}
            href={promo.href}
            className="group relative flex min-h-[172px] flex-col justify-end overflow-hidden rounded-[24px] bg-navy p-5 text-white sm:min-h-[200px] lg:min-h-0"
          >
            <Image
              src={promo.image}
              alt={promo.alt}
              fill
              sizes="(min-width: 1280px) 404px, (min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/5"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-end justify-between gap-3">
              <div>
                <p className="text-caption font-semibold text-white/75">{promo.eyebrow}</p>
                <h2 className="mt-1 text-[24px] leading-tight font-extrabold tracking-[-0.02em] text-white">
                  {promo.title}
                </h2>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
