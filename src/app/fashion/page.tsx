import type { Metadata } from "next";
import { StorefrontPage, getStorefrontMetadata } from "@/components/product/StorefrontPage";

export const metadata: Metadata = getStorefrontMetadata("fashion");

export default function FashionPage() {
  return <StorefrontPage slug="fashion" />;
}
