import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";

export const metadata: Metadata = {
  title: "Secure checkout",
  description:
    "Review your bag, choose a delivery address and pay by UPI, card or Cash on Delivery at Nukkad.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
