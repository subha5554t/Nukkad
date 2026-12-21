"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { cn } from "@/lib/cn";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totals, openDrawer } = useCart();
  const { count: wishlistCount } = useWishlist();

  if (pathname.startsWith("/checkout")) return null;

  const linkClass = (active: boolean) =>
    cn(
      "relative flex min-w-[52px] flex-col items-center justify-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-semibold transition-colors",
      active ? "text-primary" : "text-muted hover:text-ink",
    );

  return (
    <GlassPanel
      tone="lightStrong"
      rounded="pill"
      className="fixed inset-x-3 bottom-3 z-40 flex h-[62px] items-center justify-around px-1.5 md:hidden"
      aria-label="Mobile navigation"
    >
      <Link href="/" className={linkClass(pathname === "/")} aria-label="Home">
        <Home className="h-5 w-5" aria-hidden="true" />
        Home
      </Link>
      <Link
        href="/#departments"
        className={linkClass(false)}
        aria-label="Shop by department"
      >
        <LayoutGrid className="h-5 w-5" aria-hidden="true" />
        Shop
      </Link>
      <Link href="/search" className={linkClass(pathname === "/search")} aria-label="Search">
        <Search className="h-5 w-5" aria-hidden="true" />
        Search
      </Link>
      <Link href="/wishlist" className={linkClass(pathname === "/wishlist")} aria-label="Wishlist">
        <span className="relative">
          <Heart className="h-5 w-5" aria-hidden="true" />
          {wishlistCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] leading-none font-bold text-white tabular-nums">
              {wishlistCount}
            </span>
          )}
        </span>
        Wishlist
      </Link>
      <button type="button" onClick={openDrawer} className={linkClass(false)} aria-label="Open bag">
        <span className="relative">
          <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          {totals.itemCount > 0 && (
            <motion.span
              key={totals.itemCount}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 520, damping: 18 }}
              className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-action px-1 text-[9px] leading-none font-bold text-ink tabular-nums"
            >
              {totals.itemCount}
            </motion.span>
          )}
        </span>
        Bag
      </button>
    </GlassPanel>
  );
}
