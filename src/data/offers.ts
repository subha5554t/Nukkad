import type { Offer, TrustFeature } from "@/types/commerce";

export const OFFERS: Offer[] = [
  {
    id: "upi-cashback",
    eyebrow: "Sample offer",
    title: "UPI cashback up to ₹100",
    detail: "On orders above ₹999 via any UPI app",
    icon: "upi",
  },
  {
    id: "no-cost-emi",
    eyebrow: "Sample offer",
    title: "No-cost EMI above ₹5,000",
    detail: "3 & 6 month plans on major cards",
    icon: "emi",
  },
  {
    id: "first-order",
    eyebrow: "Sample offer",
    title: "₹100 off your first order",
    detail: "Applied automatically at checkout",
    icon: "first-order",
  },
];

export const TRUST_FEATURES: TrustFeature[] = [
  {
    id: "genuine",
    title: "Genuine products",
    description: "Sourced directly from authorised sellers",
    icon: "verified",
  },
  {
    id: "returns",
    title: "Easy returns",
    description: "Hassle-free 7-day doorstep pickup",
    icon: "returns",
  },
  {
    id: "secure",
    title: "Secure payment",
    description: "UPI, RuPay, cards & cash on delivery",
    icon: "secure",
  },
  {
    id: "support",
    title: "24/7 support",
    description: "Real human help in English & Hindi",
    icon: "support",
  },
];

export const POPULAR_SEARCHES: Array<{ label: string; query: string }> = [
  { label: "5G smartphones under ₹15,000", query: "smartphone" },
  { label: "Wireless noise-cancelling headphones", query: "headphones" },
  { label: "Ceramic 18-piece dinner set", query: "dinner set" },
  { label: "Vitamin C face serum", query: "vitamin c" },
  { label: "Yoga mats & fitness", query: "yoga mat" },
];

export const PROMO_BANNERS: Array<{
  id: string;
  eyebrow: string;
  title: string;
  href: string;
  image: string;
  alt: string;
}> = [
  {
    id: "electronics",
    eyebrow: "Up to 40% off electronics",
    title: "Work & study upgrades",
    href: "/category/laptops-tablets",
    image: "/images/banner-tech.webp",
    alt: "Laptop, headphones and everyday tech essentials on a desk",
  },
  {
    id: "dining",
    eyebrow: "Kitchen & dining",
    title: "Refresh your dining table",
    href: "/kitchen",
    image: "/images/banner-dining.webp",
    alt: "Dining table laid with ceramic dinnerware",
  },
];
