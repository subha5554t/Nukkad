import { BestSellers } from "@/components/home/BestSellers";
import { DealsSection } from "@/components/home/DealsSection";
import { DepartmentsSection } from "@/components/home/DepartmentsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OffersStrip } from "@/components/home/OffersStrip";
import { PromotionsSection } from "@/components/home/PromotionsSection";
import { ReviewsNewsletter } from "@/components/home/ReviewsNewsletter";
import { ShowcaseSection } from "@/components/home/ShowcaseSection";
import { TrustSection } from "@/components/home/TrustSection";
import { SHOWCASE_BLOCKS } from "@/data/products";

export default function HomePage() {
  return (
    <div className="container-nukkad pt-5 pb-4 sm:pt-6">
      <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
        <HeroSection />
        <DepartmentsSection />
        <DealsSection />
        <OffersStrip />
        {SHOWCASE_BLOCKS.map((block) => (
          <ShowcaseSection key={block.id} block={block} />
        ))}
        <BestSellers />
        <PromotionsSection />
        <TrustSection />
        <ReviewsNewsletter />
      </div>
    </div>
  );
}
