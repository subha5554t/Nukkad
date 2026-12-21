import type { Metadata } from "next";
import { StorefrontPage, getStorefrontMetadata } from "@/components/product/StorefrontPage";

export const metadata: Metadata = getStorefrontMetadata("beauty");

export default function BeautyPage() {
  return <StorefrontPage slug="beauty" />;
}
