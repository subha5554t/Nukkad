"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import type { CartTotals } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import type { CartItem } from "@/types/commerce";

export function CheckoutBagStep({
  items,
  totals,
  onUpdateQuantity,
  onRemove,
  onProceed,
}: {
  items: CartItem[];
  totals: CartTotals;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onProceed: () => void;
}) {
  const freeDelivery = totals.amountForFreeDelivery === 0;

  return (
    <section
      aria-labelledby="checkout-bag-heading"
      className="rounded-[20px] border border-line bg-white shadow-[0_10px_34px_rgba(11,27,77,0.06)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-4 sm:px-6 sm:pt-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-soft text-primary">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-label-sm tracking-[0.12em] text-primary uppercase">Step 1 of 3</p>
            <h2 id="checkout-bag-heading" className="text-headline-sm text-ink">
              Your bag
              <span className="ml-1.5 text-label-lg font-semibold text-muted tabular-nums">
                ({totals.itemCount} {totals.itemCount === 1 ? "item" : "items"})
              </span>
            </h2>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-caption font-semibold",
            freeDelivery ? "bg-[#E9F7F1] text-success" : "bg-soft text-primary",
          )}
        >
          {freeDelivery ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {freeDelivery ? "Free delivery unlocked" : "Add for free delivery"}
        </span>
      </div>

      <div className="mx-4 rounded-[14px] border border-line bg-page-bg p-3.5 sm:mx-6">
        <p className="flex items-center gap-2 text-label-sm text-ink">
          {freeDelivery ? (
            <>
              <Truck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
              Your order ships free across 19,000+ pincodes.
            </>
          ) : (
            <>
              <Truck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Add <strong className="font-bold">{formatINR(totals.amountForFreeDelivery)}</strong> more
              to unlock free delivery.
            </>
          )}
        </p>
        <div
          className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-soft"
          role="progressbar"
          aria-label="Free delivery progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={totals.freeDeliveryProgress}
        >
          <motion.div
            className={cn("h-full rounded-full", freeDelivery ? "bg-success" : "bg-primary")}
            initial={false}
            animate={{ width: `${totals.freeDeliveryProgress}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>
      </div>

      <ul className="divide-y divide-line px-4 sm:px-6" aria-label="Items in your bag">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3.5 py-5 sm:gap-4">
            <Link
              href={`/product/${item.slug}`}
              aria-label={`View ${item.title}`}
              className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[12px] border border-line bg-page-bg sm:h-[104px] sm:w-[104px]"
            >
              <Image
                src={item.customization?.preview ?? item.image}
                alt={item.customization ? `${item.title} with your custom design` : item.title}
                fill
                sizes="104px"
                unoptimized={Boolean(item.customization)}
                className="object-cover"
              />
            </Link>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <Link
                    href={`/product/${item.slug}`}
                    className="line-clamp-2 text-label-lg font-semibold text-ink transition-colors hover:text-primary sm:text-body-sm sm:font-semibold"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 text-caption text-muted">{item.variant}</p>
                  {item.customization && (
                    <p className="mt-1.5 inline-flex max-w-full items-center gap-1 truncate rounded-full bg-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                      <span className="truncate">Custom design: {item.customization.note}</span>
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title} from bag`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#FDECEC] hover:text-sale"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-2.5">
                <div>
                  <div
                    className="inline-flex items-center rounded-[10px] border border-line bg-white"
                    role="group"
                    aria-label={`Quantity for ${item.title}`}
                  >
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-l-[9px] text-ink transition-colors hover:bg-soft"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-8 text-center text-label-lg font-bold text-ink tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.title}`}
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.maxQuantity}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-r-[9px] text-ink transition-colors hover:bg-soft disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {item.quantity >= item.maxQuantity && item.maxQuantity <= 5 && (
                    <p className="mt-1.5 text-caption font-semibold text-sale">
                      Only {item.maxQuantity} available
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-body-sm font-bold text-ink tabular-nums sm:text-body-md">
                    {formatINR(item.price * item.quantity)}
                  </p>
                  {item.mrp > item.price && (
                    <p className="text-caption text-muted tabular-nums">
                      <span className="line-through">{formatINR(item.mrp * item.quantity)}</span>
                      {item.quantity > 1 && (
                        <span className="ml-1.5">{formatINR(item.price)} each</span>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-col-reverse gap-2.5 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-5 text-label-lg text-ink transition-colors hover:border-primary hover:text-primary"
        >
          Continue shopping
        </Link>
        <button
          type="button"
          onClick={onProceed}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-label-lg font-bold text-white shadow-[0_8px_20px_rgba(36,87,245,0.22)] transition-colors hover:bg-primary-hover active:scale-[0.99]"
        >
          Proceed to address
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <ul className="grid gap-2.5 border-t border-line bg-page-bg px-4 py-4 sm:grid-cols-3 sm:px-6">
        {[
          { icon: ShieldCheck, label: "100% genuine products" },
          { icon: RotateCcw, label: "7-day easy returns" },
          { icon: LockKeyhole, label: "Secure checkout" },
        ].map((item) => (
          <li key={item.label} className="flex items-center gap-2 text-caption font-semibold text-ink">
            <item.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
