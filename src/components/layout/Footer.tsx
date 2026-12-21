import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const SHOP_LINKS = [
  { label: "Mobiles & electronics", href: "/category/mobiles" },
  { label: "Laptops & tablets", href: "/category/laptops-tablets" },
  { label: "Fashion & footwear", href: "/fashion" },
  { label: "Home & kitchen", href: "/kitchen" },
  { label: "Beauty & skincare", href: "/beauty" },
  { label: "Grocery & pantry", href: "/grocery" },
];

const CARE_LINKS = [
  { label: "Help centre", href: "/info/help" },
  { label: "Track your order", href: "/info/track-order" },
  { label: "7-day returns", href: "/info/returns" },
  { label: "Shipping & delivery", href: "/info/shipping" },
  { label: "Deals of the day", href: "/deals" },
];

const COMPANY_LINKS = [
  { label: "About Nukkad", href: "/info/about" },
  { label: "Sell on Nukkad", href: "/info/sell-on-nukkad" },
  { label: "Careers", href: "/info/careers" },
  { label: "Privacy policy", href: "/info/privacy-policy" },
  { label: "Contact us", href: "/info/contact" },
];

const POPULAR_CATEGORIES = [
  { label: "Mobiles", href: "/category/mobiles" },
  { label: "Laptops & Tablets", href: "/category/laptops-tablets" },
  { label: "Fashion", href: "/fashion" },
  { label: "Footwear & Watches", href: "/category/footwear-watches" },
  { label: "Home & Kitchen", href: "/kitchen" },
  { label: "Beauty & Skincare", href: "/beauty" },
  { label: "Grocery", href: "/grocery" },
  { label: "Sports", href: "/category/sports" },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="container-nukkad pt-14 pb-28 md:pb-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Nukkad home" className="inline-flex">
              <Logo tone="light" />
            </Link>
            <p className="mt-4 max-w-xs text-body-sm text-white/70">
              Everything you need, from your nukkad. Genuine products, honest prices and delivery
              you can plan your day around.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-label-sm text-white/85">
              <MapPin className="h-4 w-4 text-action" aria-hidden="true" />
              Delivering across 19,000+ pincodes
            </p>
          </div>

          <nav aria-label="Shop" className="lg:col-span-2">
            <h2 className="text-label-sm tracking-[0.12em] text-white/55 uppercase">Shop</h2>
            <ul className="mt-4 space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/78 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Customer care" className="lg:col-span-2">
            <h2 className="text-label-sm tracking-[0.12em] text-white/55 uppercase">
              Customer care
            </h2>
            <ul className="mt-4 space-y-2.5">
              {CARE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/78 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="text-label-sm tracking-[0.12em] text-white/55 uppercase">Company</h2>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/78 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-label-sm tracking-[0.12em] text-white/55 uppercase">Reach us</h2>
            <ul className="mt-4 space-y-3 text-body-sm text-white/78">
              <li>
                <a
                  href="mailto:care@nukkad.in"
                  className="inline-flex items-start gap-2 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
                  care@nukkad.in
                </a>
              </li>
              <li>
                <a
                  href="tel:18001204499"
                  className="inline-flex items-start gap-2 tabular-nums transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
                  1800-120-4499
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
                Open 24/7, all days
              </li>
            </ul>
          </div>
        </div>

        <div className="border-b border-white/12 py-6">
          <h2 className="text-label-sm tracking-[0.12em] text-white/55 uppercase">
            Popular categories
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {POPULAR_CATEGORIES.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  className="text-body-sm text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-caption text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Nukkad. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2" aria-label="Accepted payment methods">
            <span className="text-white/55">We accept</span>
            {["UPI", "RuPay", "Visa", "Mastercard", "Net banking", "COD"].map((method) => (
              <span
                key={method}
                className="rounded-md border border-white/15 bg-white/6 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white/85"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
