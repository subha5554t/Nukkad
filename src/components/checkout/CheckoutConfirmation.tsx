"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Home,
  Info,
  MapPin,
  Package,
  PackageCheck,
  Tag,
  Truck,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { normalizeDigits, type PlacedOrder } from "@/lib/checkout";
import { formatINR } from "@/lib/format";

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

const dayFormatter = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

function formatMobile(phone: string): string {
  const digits = normalizeDigits(phone);
  const local =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
  if (local.length !== 10) return digits ? `+91 ${digits}` : "";
  return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
}

export function CheckoutConfirmation({ order }: { order: PlacedOrder }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const placedDate = new Date(order.placedAt);
  const earliest = addDays(placedDate, 2);
  const latest = addDays(placedDate, 4);
  const firstName = order.address.name.trim().split(/\s+/)[0] || "there";

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const timeline = [
    { label: "Order confirmed", detail: "Just now", icon: Check, done: true },
    { label: "Packed", detail: "Within 24 hours", icon: Package, done: false },
    { label: "Shipped", detail: "In 1–2 days", icon: Truck, done: false },
    { label: "Delivered", detail: `By ${dayFormatter.format(latest)}`, icon: Home, done: false },
  ];

  return (
    <section
      aria-labelledby="order-confirmed-heading"
      className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_16px_44px_rgba(11,27,77,0.09)]"
    >
      <div className="hero-mesh relative px-5 py-7 text-white sm:px-8 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-action/20 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-label-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm">
              <CheckCircle2 className="h-4 w-4 text-[#7CE3B6]" aria-hidden="true" />
              Order confirmed
            </span>
            <h2
              id="order-confirmed-heading"
              ref={headingRef}
              tabIndex={-1}
              className="mt-3.5 text-display-md text-white text-balance outline-none"
            >
              Thank you, {firstName}! Your order is placed.
            </h2>
            <p className="mt-3 max-w-xl text-body-sm text-white/80">
              We&apos;ve received your order{" "}
              <strong className="font-bold text-white tabular-nums">#{order.id}</strong>. A
              confirmation would normally reach you by SMS and email at this step.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-label-sm font-bold text-ink shadow-[0_8px_20px_rgba(7,18,53,0.25)]">
              <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
              Arriving {dayFormatter.format(earliest)} – {dayFormatter.format(latest)}
            </span>
            <span className="rounded-full bg-white/12 px-3 py-2 text-label-sm font-semibold text-white ring-1 ring-white/25 tabular-nums">
              #{order.id}
            </span>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-page-bg px-4 py-4 sm:px-8">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Order progress">
          {timeline.map((stage, index) => (
            <li key={stage.label} className="relative flex items-start gap-2.5">
              <span
                className={
                  stage.done
                    ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success text-white"
                    : "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-muted"
                }
              >
                <stage.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-label-sm font-bold text-ink">
                  {stage.label}
                  {stage.done && <span className="sr-only"> (completed)</span>}
                </span>
                <span className="block text-caption text-muted">{stage.detail}</span>
              </span>
              {index < timeline.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-4 left-[calc(100%-2px)] hidden h-px w-3 bg-line sm:block lg:w-6"
                />
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-7 lg:p-7">
        <div className="space-y-4">
          <div className="rounded-[18px] border border-line bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-title-lg text-ink">
                Items in this order
                <span className="ml-1.5 text-label-lg font-semibold text-muted tabular-nums">
                  ({order.totals.itemCount})
                </span>
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F7F1] px-2.5 py-1 text-caption font-semibold text-success">
                <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {order.totals.delivery === 0 ? "Free delivery" : `${formatINR(order.totals.delivery)} delivery`}
              </span>
            </div>

            <ul className="mt-4 divide-y divide-line">
              {order.items.map((item) => (
                <li key={item.id} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-[11px] border border-line bg-page-bg"
                    aria-label={`View ${item.title}`}
                  >
                    <Image
                      src={item.customization?.preview ?? item.image}
                      alt={item.title}
                      fill
                      sizes="68px"
                      unoptimized={Boolean(item.customization)}
                      className="object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.slug}`}
                          className="line-clamp-2 text-label-lg font-semibold text-ink transition-colors hover:text-primary"
                        >
                          {item.title}
                        </Link>
                        <p className="mt-0.5 text-caption text-muted">
                          {item.variant} · Qty {item.quantity}
                        </p>
                        {item.customization && (
                          <p className="mt-1 inline-flex max-w-full items-center gap-1 truncate rounded-full bg-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                            <span className="truncate">
                              Custom design: {item.customization.note}
                            </span>
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 text-label-lg font-bold text-ink tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[18px] border border-line bg-white p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-title-lg text-ink">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                Delivering to
              </h3>
              <p className="mt-2.5 text-label-lg font-bold text-ink">
                {order.address.name}{" "}
                <span className="ml-1 rounded-full bg-soft px-2 py-0.5 text-[11px] font-bold text-primary">
                  {order.address.label}
                </span>
              </p>
              <p className="mt-1 text-body-sm text-muted">
                {order.address.line1}
                {order.address.line2 ? `, ${order.address.line2}` : ""}
                <br />
                {order.address.city}, {order.address.state} —{" "}
                <span className="font-semibold text-ink tabular-nums">{order.address.pincode}</span>
              </p>
              <p className="mt-1.5 text-caption text-muted tabular-nums">
                {formatMobile(order.address.phone)}
              </p>
            </div>

            <div className="rounded-[18px] border border-line bg-white p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-title-lg text-ink">
                <Tag className="h-4 w-4 text-primary" aria-hidden="true" />
                Delivery &amp; payment
              </h3>
              <p className="mt-2.5 text-label-lg font-bold text-ink">
                Estimated delivery {dayFormatter.format(earliest)} – {dayFormatter.format(latest)}
              </p>
              <p className="mt-1 text-body-sm text-muted">
                {order.paymentSummary}. Usually dispatched within 24 hours from the nearest Nukkad
                fulfilment hub.
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-soft px-2.5 py-1 text-caption font-semibold text-primary">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                7-day easy returns on eligible items
              </p>
            </div>
          </div>

          <p className="flex items-start gap-2.5 rounded-[14px] border border-dashed border-primary/35 bg-[#F6F9FF] p-3.5 text-caption text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink">This is a demonstration storefront.</strong>{" "}
              #{order.id} is a sample order reference, no payment was collected and nothing will be
              shipped. Your bag has been cleared after this confirmation.
            </span>
          </p>
        </div>

        <div className="space-y-3.5">
          <CheckoutSummary
            items={order.items}
            totals={order.totals}
            address={order.address}
            paymentSummary={order.paymentSummary}
          />
          <Link
            href="/"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-label-lg font-bold text-white shadow-[0_8px_20px_rgba(36,87,245,0.22)] transition-colors hover:bg-primary-hover"
          >
            Continue shopping
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/deals"
              className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-label-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              Explore today&apos;s deals
            </Link>
            <Link
              href="/info/track-order"
              className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-label-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              Track order help
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
