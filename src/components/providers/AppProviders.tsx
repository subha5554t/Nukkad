"use client";

import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartToast } from "@/components/motion/CartToast";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import { WishlistProvider } from "@/components/providers/WishlistProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <CartProvider>
        <WishlistProvider>
          {children}
          <CartDrawer />
          <CartToast />
        </WishlistProvider>
      </CartProvider>
    </SmoothScrollProvider>
  );
}
