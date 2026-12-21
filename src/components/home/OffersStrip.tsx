import { CreditCard, Gift, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { OFFERS } from "@/data/offers";

const OFFER_ICONS = {
  upi: Smartphone,
  emi: CreditCard,
  "first-order": Gift,
} as const;

export function OffersStrip() {
  return (
    <section aria-label="Sample bank and payment offers">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {OFFERS.map((offer, index) => {
          const Icon = OFFER_ICONS[offer.icon];
          return (
            <Reveal key={offer.id} delay={index * 0.06}>
              <div className="flex h-full items-start gap-3.5 rounded-[16px] border border-line bg-white p-4 shadow-[0_1px_3px_rgba(11,27,77,0.05)] sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-muted uppercase">
                    {offer.eyebrow}
                  </p>
                  <h2 className="mt-1 text-title-lg text-ink">{offer.title}</h2>
                  <p className="mt-1 text-body-sm text-muted">{offer.detail}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
