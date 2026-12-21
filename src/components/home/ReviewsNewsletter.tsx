import { Star } from "lucide-react";
import { NewsletterForm } from "@/components/motion/NewsletterForm";
import { Reveal } from "@/components/motion/Reveal";
import { TESTIMONIALS } from "@/data/testimonials";

export function ReviewsNewsletter() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-6"
    >
      <div className="lg:col-span-7">
        <h2 id="reviews-heading" className="sr-only">
          Customer reviews and newsletter
        </h2>
        <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.07} className="h-full">
              <article className="flex h-full flex-col justify-between gap-5 rounded-[14px] border border-line bg-white p-4 shadow-[0_1px_3px_rgba(11,27,77,0.06)] sm:p-5">
                <div>
                  <div
                    className="flex items-center gap-0.5 text-rating"
                    role="img"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4"
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-body-sm text-muted">“{testimonial.quote}”</p>
                </div>
                <div className="flex items-center gap-2.5 border-t border-line pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-label-sm font-bold text-primary">
                    {testimonial.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-label-sm font-semibold text-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-caption text-muted">
                      {testimonial.city} • Verified buyer
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.08} className="lg:col-span-5">
        <div className="hero-mesh relative flex h-full flex-col justify-center overflow-hidden rounded-[24px] p-6 text-white sm:p-8">
          <div
            className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-primary/40 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="text-label-sm tracking-[0.12em] text-white/65 uppercase">
              Nukkad insider
            </p>
            <h3 className="mt-2 text-[26px] leading-tight font-extrabold tracking-[-0.02em] text-white">
              Get ₹100 off your first order
            </h3>
            <p className="mt-2 text-body-sm text-white/80">
              Weekly deals and restock alerts, never spam.
            </p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-caption text-white/70">
              <li>Early access to sales</li>
              <li aria-hidden="true">·</li>
              <li>Restock alerts</li>
              <li aria-hidden="true">·</li>
              <li>No spam, ever</li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
