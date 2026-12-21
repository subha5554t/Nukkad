"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { formatINR } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    totals,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isDrawerOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
    previousFocusRef.current?.focus?.();
    return undefined;
  }, [isDrawerOpen]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.button
            key="cart-backdrop"
            type="button"
            aria-label="Close bag"
            onClick={closeDrawer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] cursor-pointer bg-navy/50 backdrop-blur-[2px]"
          />
          <motion.aside
            key="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 38 }}
            className="fixed top-0 right-0 z-[80] flex h-[100dvh] w-full max-w-[440px] flex-col bg-white shadow-[-18px_0_50px_rgba(11,27,77,0.2)]"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 id="cart-drawer-title" className="flex items-baseline gap-2 text-headline-sm text-ink">
                Your bag
                <span className="text-label-lg font-semibold text-muted tabular-nums">
                  ({totals.itemCount})
                </span>
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="border-b border-line bg-page-bg px-5 py-3.5">
                <p className="flex items-center gap-2 text-label-sm text-ink">
                  {totals.amountForFreeDelivery > 0 ? (
                    <>
                      <Truck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      Add <strong className="font-bold">{formatINR(totals.amountForFreeDelivery)}</strong>{" "}
                      more for free delivery
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      You&apos;ve unlocked free delivery
                    </>
                  )}
                </p>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-soft"
                  role="progressbar"
                  aria-label="Free delivery progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={totals.freeDeliveryProgress}
                >
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={false}
                    animate={{ width: `${totals.freeDeliveryProgress}%` }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto overscroll-contain px-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-soft text-primary">
                    <ShoppingBag className="h-9 w-9" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-headline-sm text-ink">Your bag is feeling light</h3>
                  <p className="mt-2 max-w-[260px] text-body-sm text-muted">
                    Add a few everyday essentials and they will show up here.
                  </p>
                  <Link
                    href="/"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-label-lg text-white transition-colors hover:bg-primary-hover"
                  >
                    Start shopping
                  </Link>
                </div>
              ) : (
                <ul>
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3 border-b border-line py-4 last:border-b-0">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="relative h-[78px] w-[78px] shrink-0 overflow-hidden rounded-[10px] border border-line bg-page-bg"
                      >
                        <Image
                          src={item.customization?.preview ?? item.image}
                          alt={item.title}
                          fill
                          sizes="78px"
                          unoptimized={Boolean(item.customization)}
                          className="object-cover"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={closeDrawer}
                            className="line-clamp-2 text-label-lg text-ink transition-colors hover:text-primary"
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from bag`}
                            onClick={() => removeItem(item.id)}
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#FDECEC] hover:text-sale"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="mt-0.5 text-caption text-muted">{item.variant}</p>
                        {item.customization && (
                          <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                            Custom: {item.customization.note}
                          </p>
                        )}

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div
                            className="inline-flex items-center rounded-[9px] border border-line bg-white"
                            role="group"
                            aria-label={`Quantity for ${item.title}`}
                          >
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.title}`}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-l-[8px] text-ink transition-colors hover:bg-soft"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="min-w-7 text-center text-label-lg text-ink tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.title}`}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.maxQuantity}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-r-[8px] text-ink transition-colors hover:bg-soft disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-label-lg font-bold text-ink tabular-nums">
                              {formatINR(item.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-caption text-muted tabular-nums">
                                {formatINR(item.price)} each
                              </p>
                            )}
                          </div>
                        </div>
                        {item.quantity >= item.maxQuantity && item.maxQuantity <= 5 && (
                          <p className="mt-1.5 text-caption font-semibold text-sale">
                            Only {item.maxQuantity} available
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line bg-white px-5 pt-4 pb-5">
                <dl className="space-y-2 text-body-sm">
                  {totals.savings > 0 && (
                    <div className="flex items-center justify-between">
                      <dt className="text-muted">Savings vs MRP</dt>
                      <dd className="font-semibold text-success tabular-nums">
                        −{formatINR(totals.savings)}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Delivery</dt>
                    <dd className={totals.delivery === 0 ? "font-semibold text-success" : "font-semibold text-ink tabular-nums"}>
                      {totals.delivery === 0 ? "FREE" : formatINR(totals.delivery)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-3">
                    <dt className="text-label-lg font-bold text-ink">Total</dt>
                    <dd className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink tabular-nums">
                      {formatINR(totals.total)}
                    </dd>
                  </div>
                </dl>
                <p className="mt-1 text-caption text-muted">Inclusive of all taxes</p>

                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-label-lg font-bold text-white transition-colors hover:bg-primary-hover active:scale-[0.99]"
                >
                  Move to checkout
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="mt-2 h-10 w-full rounded-full text-label-lg text-primary transition-colors hover:bg-soft"
                >
                  Continue shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
