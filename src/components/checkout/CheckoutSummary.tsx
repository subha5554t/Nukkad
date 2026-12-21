import Image from "next/image";
import { CreditCard, MapPin, ReceiptText, ShieldCheck, Truck } from "lucide-react";
import type { CartTotals } from "@/lib/cart";
import { cn } from "@/lib/cn";
import type { Address } from "@/lib/checkout";
import { formatINR } from "@/lib/format";
import type { CartItem } from "@/types/commerce";

export function CheckoutSummary({
  items,
  totals,
  address,
  paymentSummary,
}: {
  items: CartItem[];
  totals: CartTotals;
  address?: Address | null;
  paymentSummary?: string;
}) {
  const previewItems = items.slice(0, 4);
  const hiddenCount = Math.max(0, items.length - previewItems.length);

  return (
    <aside
      aria-label="Order summary"
      className="rounded-[20px] border border-line bg-white p-5 shadow-[0_10px_34px_rgba(11,27,77,0.06)]"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="inline-flex items-center gap-2 text-title-lg text-ink">
          <ReceiptText className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
          Order summary
        </h2>
        <span className="rounded-full bg-soft px-2.5 py-1 text-caption font-semibold text-primary tabular-nums">
          {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
        </span>
      </div>

      {previewItems.length > 0 && (
        <div className="mt-4 flex items-center gap-2.5 border-b border-line pb-4">
          <div className="flex items-center pl-2">
            {previewItems.map((item) => (
              <span
                key={item.id}
                className="relative -ml-2 h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-page-bg shadow-[0_2px_8px_rgba(11,27,77,0.1)]"
              >
                <Image
                  src={item.customization?.preview ?? item.image}
                  alt=""
                  fill
                  sizes="40px"
                  unoptimized={Boolean(item.customization)}
                  className="object-cover"
                />
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-soft text-caption font-bold text-primary">
                +{hiddenCount}
              </span>
            )}
          </div>
          <p className="min-w-0 flex-1 truncate text-caption text-muted">
            {items[0]?.title}
            {items.length > 1 ? ` and ${items.length - 1} more` : ""}
          </p>
        </div>
      )}

      <dl className="mt-4 space-y-2.5 text-body-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted">
            MRP total{" "}
            <span className="text-caption">
              ({totals.itemCount} {totals.itemCount === 1 ? "item" : "items"})
            </span>
          </dt>
          <dd className="font-semibold text-ink tabular-nums">{formatINR(totals.mrpTotal)}</dd>
        </div>
        {totals.savings > 0 && (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Product discount</dt>
            <dd className="font-semibold text-success tabular-nums">−{formatINR(totals.savings)}</dd>
          </div>
        )}
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted">Delivery fee</dt>
          <dd
            className={cn(
              "font-semibold tabular-nums",
              totals.delivery === 0 ? "text-success" : "text-ink",
            )}
          >
            {totals.delivery === 0 ? "FREE" : formatINR(totals.delivery)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-start gap-2 rounded-[12px] bg-page-bg px-3 py-2.5 text-caption text-muted">
        <Truck
          className={cn(
            "mt-0.5 h-4 w-4 shrink-0",
            totals.amountForFreeDelivery === 0 ? "text-success" : "text-primary",
          )}
          aria-hidden="true"
        />
        {totals.amountForFreeDelivery === 0 ? (
          <span className="font-semibold text-ink">You&apos;ve unlocked free delivery.</span>
        ) : (
          <span>
            Add <strong className="font-bold text-ink">{formatINR(totals.amountForFreeDelivery)}</strong>{" "}
            more for free delivery.
          </span>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-4">
        <div>
          <p className="text-label-lg font-bold text-ink">Total payable</p>
          <p className="mt-0.5 text-caption text-muted">Inclusive of all taxes</p>
        </div>
        <p className="font-display text-[28px] leading-none font-extrabold tracking-[-0.03em] text-ink tabular-nums">
          {formatINR(totals.total)}
        </p>
      </div>

      {totals.savings > 0 && (
        <p className="mt-2.5 inline-flex rounded-full bg-[#E9F7F1] px-3 py-1 text-caption font-bold text-success tabular-nums">
          You save {formatINR(totals.savings)} on this order
        </p>
      )}

      {address && (
        <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-line bg-white p-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-caption font-bold text-ink">
              Deliver to {address.name}{" "}
              <span className="font-semibold text-muted">· {address.label}</span>
            </p>
            <p className="mt-0.5 line-clamp-2 text-caption text-muted">
              {address.line1}, {address.city}, {address.state} — {address.pincode}
            </p>
          </div>
        </div>
      )}

      {paymentSummary && (
        <div className="mt-2.5 flex items-start gap-2.5 rounded-[12px] border border-line bg-white p-3">
          <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-caption font-bold text-ink">Paying via</p>
            <p className="mt-0.5 truncate text-caption text-muted">{paymentSummary}</p>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-caption text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
        <span>
          <strong className="font-semibold text-ink">100% secure checkout.</strong> Demo storefront —
          no real payment is collected and no card details are stored.
        </span>
      </div>
    </aside>
  );
}
