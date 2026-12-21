import { BadgeCheck, Headphones, RotateCcw, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TRUST_FEATURES } from "@/data/offers";

const TRUST_ICONS = {
  verified: BadgeCheck,
  returns: RotateCcw,
  secure: ShieldCheck,
  support: Headphones,
} as const;

export function TrustSection() {
  return (
    <section
      aria-label="Nukkad buyer guarantees"
      className="rounded-[24px] bg-soft px-5 py-6 sm:px-8 sm:py-8 lg:px-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {TRUST_FEATURES.map((feature, index) => {
          const Icon = TRUST_ICONS[feature.icon];
          return (
            <Reveal key={feature.id} delay={index * 0.06}>
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-white text-primary shadow-[0_4px_12px_rgba(11,27,77,0.08)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-title-lg text-ink">{feature.title}</h2>
                  <p className="mt-1 text-body-sm text-muted">{feature.description}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
