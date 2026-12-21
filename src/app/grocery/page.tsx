import type { Metadata } from "next";
import { StorefrontPage, getStorefrontMetadata } from "@/components/product/StorefrontPage";

export const metadata: Metadata = getStorefrontMetadata("grocery");

export default function GroceryPage() {
  return <StorefrontPage slug="grocery" />;
}
