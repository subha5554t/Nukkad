import type { Metadata } from "next";
import { StorefrontPage, getStorefrontMetadata } from "@/components/product/StorefrontPage";

export const metadata: Metadata = getStorefrontMetadata("kitchen");

export default function KitchenPage() {
  return <StorefrontPage slug="kitchen" />;
}
