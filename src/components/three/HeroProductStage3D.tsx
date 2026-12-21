"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Star, Truck } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useWebglAvailable } from "@/lib/webgl";

const Hero3DScene = dynamic(() => import("@/components/three/Hero3DScene"), {
  ssr: false,
  loading: () => <StagePoster />,
});

function StagePoster() {
  return (
    <div className="relative h-full w-full">
      <Image
        src="/images/hero-headphones.webp"
        alt="Wireless noise-cancelling headphones"
        fill
        priority
        sizes="(min-width: 1024px) 420px, 320px"
        className="object-contain p-7 drop-shadow-[0_24px_36px_rgba(2,6,23,0.5)]"
      />
    </div>
  );
}

export function HeroProductStage3D() {
  const webglAvailable = useWebglAvailable();

  return (
    <div
      className="relative h-[290px] w-full sm:h-[330px] lg:h-[420px] lg:w-[390px] xl:w-[410px]"
      role="img"
      aria-label="3D preview of wireless noise-cancelling headphones in matte charcoal"
    >
      <div className="absolute inset-0">
        {webglAvailable === null && (
          <div className="flex h-full items-center justify-center" aria-hidden="true">
            <div className="h-56 w-56 animate-pulse rounded-full bg-white/8" />
          </div>
        )}
        {webglAvailable === true && <Hero3DScene />}
        {webglAvailable === false && <StagePoster />}
      </div>

      <GlassPanel
        tone="darkSubtle"
        rounded="card"
        className="pointer-events-none absolute top-2 left-0 z-10 hidden items-center gap-2.5 px-3.5 py-2.5 sm:flex lg:top-5"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white">
          <Truck className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <span className="leading-tight text-white">
          <span className="block text-label-sm font-bold">Free delivery</span>
          <span className="block text-caption text-white/75">On orders above ₹499</span>
        </span>
      </GlassPanel>

      <GlassPanel
        tone="darkSubtle"
        rounded="card"
        className="pointer-events-none absolute right-0 bottom-2 z-10 flex items-center gap-2.5 px-3.5 py-2.5 lg:right-1 lg:bottom-6"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12">
          <Star className="h-[18px] w-[18px] text-rating" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        </span>
        <span className="leading-tight text-white">
          <span className="block text-label-sm font-bold">4.8 rated</span>
          <span className="block text-caption text-white/75">By shoppers across India</span>
        </span>
      </GlassPanel>
    </div>
  );
}
