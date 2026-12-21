"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { ChevronDown, Heart, LayoutGrid, MapPin, Search, ShoppingBag, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { HeaderSearch } from "@/components/layout/HeaderSearch";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const { totals, openDrawer, isDrawerOpen } = useCart();
  const { count: wishlistCount } = useWishlist();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuState, setMenuState] = useState<{
    path: string;
    megaOpen: boolean;
    mobileSearchOpen: boolean;
  }>(() => ({ path: pathname, megaOpen: false, mobileSearchOpen: false }));
  // Panels are scoped to the route they were opened on, so navigation closes them
  // without needing a state-resetting effect.
  const onCurrentPath = menuState.path === pathname;
  const megaOpen = onCurrentPath && menuState.megaOpen;
  const mobileSearchOpen = onCurrentPath && menuState.mobileSearchOpen;

  const updateMenu = useCallback(
    (patch: { megaOpen?: boolean; mobileSearchOpen?: boolean }) => {
      setMenuState((current) => {
        const base =
          current.path === pathname
            ? current
            : { path: pathname, megaOpen: false, mobileSearchOpen: false };
        return { ...base, ...patch };
      });
    },
    [pathname],
  );

  const lastScroll = useRef(0);
  const megaButtonRef = useRef<HTMLButtonElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScroll.current;
    setScrolled(latest > 12);

    if (latest <= 80 || latest < previous - 4) {
      setHidden(false);
    } else if (
      latest > 140 &&
      latest > previous + 5 &&
      !megaOpen &&
      !mobileSearchOpen &&
      !isDrawerOpen
    ) {
      setHidden(true);
    }
    lastScroll.current = latest;
  });

  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !megaButtonRef.current?.contains(target) &&
        !megaPanelRef.current?.contains(target)
      ) {
        updateMenu({ megaOpen: false });
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") updateMenu({ megaOpen: false });
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [megaOpen, updateMenu]);

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-112%" : "0%" }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-line bg-white shadow-[0_8px_28px_rgba(11,27,77,0.08)]"
          : "glass-light border-white/60",
      )}
    >
      <div className="container-nukkad relative flex h-[72px] items-center justify-between gap-2 sm:gap-3 lg:gap-5">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href="/"
            aria-label="Nukkad home"
            className="inline-flex shrink-0 items-center rounded-[12px]"
          >
            <Logo className="scale-[0.92] origin-left sm:scale-100" />
          </Link>
          <button
            ref={megaButtonRef}
            type="button"
            aria-expanded={megaOpen}
            aria-controls="mega-menu-panel"
            aria-label="All categories"
            onClick={() => {
              updateMenu({ megaOpen: !megaOpen, mobileSearchOpen: false });
            }}
            className={cn(
              "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-label-sm transition-colors sm:px-3.5",
              megaOpen
                ? "bg-primary text-white"
                : "bg-soft text-ink hover:bg-primary hover:text-white",
            )}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">All categories</span>
            <ChevronDown
              className={cn(
                "hidden h-4 w-4 transition-transform xl:block",
                megaOpen && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="hidden min-w-0 flex-1 justify-center lg:flex">
          <HeaderSearch className="w-full max-w-[560px]" />
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <div
            className="mr-2 hidden items-center gap-1.5 xl:flex"
            title="Delivering to 700001"
          >
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            <span className="leading-tight">
              <span className="block text-caption text-muted">Deliver to</span>
              <span className="block text-label-sm text-ink tabular-nums">700001</span>
            </span>
          </div>

          <button
            type="button"
            aria-label={mobileSearchOpen ? "Close search" : "Open search"}
            aria-expanded={mobileSearchOpen}
            onClick={() => {
              updateMenu({ mobileSearchOpen: !mobileSearchOpen, megaOpen: false });
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft lg:hidden"
          >
            {mobileSearchOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Search className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} saved items`}
            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft sm:inline-flex"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open cart, ${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"}`}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-soft px-2.5 text-ink transition-colors hover:bg-[#DCE6FF] sm:px-3"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="hidden text-label-sm sm:inline">Cart</span>
            <motion.span
              key={totals.itemCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 520, damping: 16 }}
              className="flex h-5 min-w-5 items-center justify-center rounded-full bg-action px-1.5 text-[11px] leading-none font-bold text-ink tabular-nums"
            >
              {totals.itemCount}
            </motion.span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            key="mobile-search"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-visible lg:hidden"
          >
            <div className="container-nukkad pb-3">
              <HeaderSearch
                mobile
                autoFocus
                onNavigate={() => updateMenu({ mobileSearchOpen: false })}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {megaOpen && (
          <MegaMenu
            panelRef={megaPanelRef}
            onNavigate={() => updateMenu({ megaOpen: false })}
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
}
