"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "motion/react";
import {
  BadgeCheck,
  CreditCard,
  MapPin,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  Zap,
} from "lucide-react";
import { useCallback, useMemo, useState, type FormEvent } from "react";
import type { CustomizerApplyPayload } from "@/components/customizer/ProductCustomizerCanvas";
import { useCart } from "@/components/providers/CartProvider";
import { RatingStars } from "@/components/ui/RatingStars";
import { cn } from "@/lib/cn";
import { discountPercent, formatINR, formatNumber } from "@/lib/format";
import type { CartCustomization, Product } from "@/types/commerce";

const ProductCustomizerModal = dynamic(
  () =>
    import("@/components/customizer/ProductCustomizerModal").then(
      (mod) => mod.ProductCustomizerModal,
    ),
  { ssr: false, loading: () => null },
);

interface PincodeResult {
  status: "success" | "error";
  message: string;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

const deliveryDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
});

export function ProductPurchasePanel({ product }: { product: Product }) {
  const { addItem } = useCart();

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.options.map((option) => [option.name, option.values[0] ?? ""])),
  );
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState<CartCustomization | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<PincodeResult | null>(null);

  const stock = Math.max(0, product.stock);
  const lowStock = stock > 0 && stock <= 4;
  const off = discountPercent(product.price, product.mrp);
  const variant = product.options
    .map((option) => selectedOptions[option.name] ?? "")
    .filter(Boolean)
    .join(" · ");
  const emiPerMonth = product.emiEligible ? Math.ceil(product.price / 6) : null;

  const reviewHighlights = useMemo(
    () => [
      { icon: BadgeCheck, title: "Genuine product", detail: "Sourced from authorised sellers" },
      {
        icon: RotateCcw,
        title: "7-day returns",
        detail: "Doorstep pickup on eligible items",
      },
      {
        icon: ShieldCheck,
        title: "Secure payments",
        detail: "UPI, cards, net banking & COD",
      },
    ],
    [],
  );

  const handleApplyCustomization = useCallback((payload: CustomizerApplyPayload) => {
    const id = `cust-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    setCustomization({
      id,
      template: payload.template,
      preview: payload.preview,
      note: payload.note,
      text: payload.text,
    });
    setCustomizerOpen(false);
  }, []);

  const closeCustomizer = useCallback(() => setCustomizerOpen(false), []);

  function handleAddToCart() {
    if (stock <= 0) return;
    addItem({
      product,
      variant: variant || undefined,
      quantity: Math.min(quantity, stock),
      customization: customization ?? undefined,
    });
  }

  function handlePincodeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = pincode.replace(/\D/g, "").slice(0, 6);
    if (!/^[1-9][0-9]{5}$/.test(digits)) {
      setPincodeResult({
        status: "error",
        message: "Enter a valid 6-digit Indian pincode. It can't start with 0.",
      });
      return;
    }
    const now = new Date();
    const earliest = addDays(now, product.freeDeliveryEligible ? 2 : 3);
    const latest = addDays(now, product.freeDeliveryEligible ? 4 : 6);
    setPincodeResult({
      status: "success",
      message: `Delivery to ${digits} by ${deliveryDateFormatter.format(earliest)} – ${deliveryDateFormatter.format(latest)} · ${
        product.freeDeliveryEligible
          ? "Free delivery eligible"
          : "₹49 delivery, free on orders above ₹499"
      }`,
    });
  }

  return (
    <div className="rounded-[20px] border border-line bg-white p-5 shadow-[0_10px_34px_rgba(11,27,77,0.07)] sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-soft px-3 py-1 text-caption font-semibold text-primary">
          {product.brand}
        </span>
        <span className="text-caption text-muted">{product.subcategory}</span>
      </div>

      <h1 className="mt-2.5 text-headline-lg text-ink text-balance">{product.title}</h1>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-success px-2 py-0.5 text-label-sm font-bold text-white tabular-nums">
          {product.rating.toFixed(1)}
          <StarGlyph />
        </span>
        <RatingStars rating={product.rating} size={15} />
        <span className="text-caption text-muted tabular-nums">
          {formatNumber(product.reviewCount)} ratings
        </span>
        <span className="text-caption text-muted" aria-hidden="true">
          ·
        </span>
        <a href="#reviews" className="text-caption font-semibold text-primary hover:text-primary-hover">
          Read reviews
        </a>
      </div>

      <div className="mt-4 border-t border-line pt-4">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-[32px] leading-none font-extrabold tracking-[-0.03em] text-ink tabular-nums">
            {formatINR(product.price)}
          </span>
          {product.mrp > product.price && (
            <>
              <span className="text-body-md text-muted line-through tabular-nums">
                {formatINR(product.mrp)}
              </span>
              <span className="text-label-lg font-bold text-success">
                {off}% off
              </span>
            </>
          )}
        </div>
        {product.mrp > product.price && (
          <p className="mt-1.5 text-caption text-success">
            You save {formatINR(product.mrp - product.price)} · Inclusive of all taxes
          </p>
        )}
        {emiPerMonth !== null && (
          <p className="mt-2 inline-flex items-start gap-1.5 rounded-[8px] bg-soft px-3 py-1.5 text-caption text-ink">
            <CreditCard className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              No-cost EMI from{" "}
              <strong className="font-bold tabular-nums">{formatINR(emiPerMonth)}/month</strong> for
              6 months <span className="text-muted">(sample offer)</span>
            </span>
          </p>
        )}

        <p
          className={cn(
            "mt-3 inline-flex items-center gap-2 text-label-sm",
            stock <= 0 ? "font-bold text-sale" : lowStock ? "font-bold text-sale" : "text-success",
          )}
        >
          <span
            className={cn(
              "inline-block h-2 w-2 rounded-full",
              stock <= 0 ? "bg-sale" : lowStock ? "bg-sale" : "bg-success",
            )}
            aria-hidden="true"
          />
          {stock <= 0 ? "Out of stock" : lowStock ? `Only ${stock} left — order soon` : "In stock"}
          {stock > 0 && (
            <span className="font-normal text-muted">· Usually dispatched in 24 hours</span>
          )}
        </p>
      </div>

      {product.options.length > 0 && (
        <div className="mt-5 space-y-4 border-t border-line pt-5">
          {product.options.map((option) => (
            <div key={option.name} role="group" aria-label={option.name}>
              <p className="mb-2 text-label-sm tracking-[0.08em] text-muted uppercase">
                {option.name}
                <span className="ml-1.5 normal-case tracking-normal text-ink">
                  · {selectedOptions[option.name]}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {option.values.map((value) => {
                  const active = selectedOptions[option.name] === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setSelectedOptions((current) => ({ ...current, [option.name]: value }))
                      }
                      className={cn(
                        "min-h-10 rounded-[10px] border px-3.5 py-2 text-label-lg transition-[border-color,background-color,color,box-shadow]",
                        active
                          ? "border-primary bg-[#F3F7FF] text-ink ring-2 ring-primary/15"
                          : "border-line bg-white text-muted hover:border-primary/50 hover:text-ink",
                      )}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <div>
          <p className="mb-2 text-label-sm tracking-[0.08em] text-muted uppercase">Quantity</p>
          <div className="inline-flex items-center rounded-full border border-line bg-white">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              disabled={quantity <= 1}
              className="inline-flex h-11 w-11 items-center justify-center rounded-l-full text-ink transition-colors hover:bg-soft disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className="min-w-9 text-center text-label-lg font-bold text-ink tabular-nums"
              aria-live="polite"
              aria-label={`Quantity ${quantity}`}
            >
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((value) => Math.min(stock, value + 1))}
              disabled={quantity >= stock || stock <= 0}
              className="inline-flex h-11 w-11 items-center justify-center rounded-r-full text-ink transition-colors hover:bg-soft disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-caption text-muted">Line total</p>
          <p className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink tabular-nums">
            {formatINR(product.price * quantity)}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-[14px] border border-dashed border-primary/35 bg-[#F6F9FF] p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-primary shadow-[0_2px_8px_rgba(11,27,77,0.08)]">
              <Palette className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-label-lg font-bold text-ink">Make it yours</p>
              <p className="mt-0.5 text-caption text-muted">
                Add a name, message or sticker in the design studio. Your preview travels with the
                bag item.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCustomizerOpen(true)}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-primary bg-white px-4 text-label-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {customization ? "Edit design" : "Customize"}
          </button>
        </div>

        {customization && (
          <div className="mt-3.5 flex items-center gap-3 rounded-[12px] border border-line bg-white p-2.5">
            <Image
              src={customization.preview}
              alt="Your custom design preview"
              width={96}
              height={72}
              unoptimized
              className="h-[64px] w-[86px] shrink-0 rounded-[8px] border border-line object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-1 rounded-full bg-soft px-2 py-0.5 text-[11px] font-bold text-primary">
                Custom design attached
              </p>
              <p className="mt-1 truncate text-label-sm text-ink">{customization.note}</p>
              {customization.text && (
                <p className="truncate text-caption text-muted">“{customization.text}”</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCustomization(null)}
              aria-label="Remove custom design"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#FDECEC] hover:text-sale"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handlePincodeSubmit} className="mt-4" noValidate>
        <label htmlFor="pdp-pincode" className="mb-2 flex items-center gap-1.5 text-label-sm font-semibold text-ink">
          <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
          Check delivery at your pincode
        </label>
        <div className="flex items-center gap-2">
          <input
            id="pdp-pincode"
            name="pincode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            placeholder="e.g. 700001"
            value={pincode}
            onChange={(event) => {
              setPincode(event.target.value.replace(/\D/g, "").slice(0, 6));
              if (pincodeResult) setPincodeResult(null);
            }}
            aria-invalid={pincodeResult?.status === "error"}
            aria-describedby="pdp-pincode-result"
            className="field h-11 flex-1 tabular-nums"
          />
          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-[12px] border border-primary px-4 text-label-lg font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Check
          </button>
        </div>
        <p
          id="pdp-pincode-result"
          aria-live="polite"
          className={cn(
            "mt-2 min-h-4 text-caption",
            pincodeResult?.status === "success" && "font-semibold text-success",
            pincodeResult?.status === "error" && "font-semibold text-sale",
            !pincodeResult && "text-muted",
          )}
        >
          {pincodeResult?.message ?? "Free delivery on eligible orders above ₹499."}
        </p>
      </form>

      <div className="mt-4 flex flex-col gap-2.5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={handleAddToCart}
          disabled={stock <= 0}
          className="inline-flex h-13 min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-action px-6 text-[15px] font-bold text-ink transition-colors hover:bg-action-hover active:bg-action-pressed disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          {stock <= 0 ? "Out of stock" : "Add to Cart"}
        </motion.button>
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-caption text-muted">
          <span className="inline-flex items-center gap-1">
            <Truck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {product.freeDeliveryEligible ? "Free delivery eligible" : "Delivery from ₹49"}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Tag className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            No-cost EMI {product.emiEligible ? "available" : "on orders above ₹5,000"}
          </span>
        </p>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-line pt-4 sm:grid-cols-3">
        {reviewHighlights.map((item) => (
          <li key={item.title} className="flex items-start gap-2">
            <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            <span>
              <span className="block text-caption font-bold text-ink">{item.title}</span>
              <span className="block text-caption text-muted">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[12px] bg-page-bg px-3.5 py-3 text-caption text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Smartphone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          UPI cashback up to ₹100 <span className="text-muted">(sample)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-action" aria-hidden="true" />
          ₹100 off your first order <span className="text-muted">(sample)</span>
        </span>
      </div>

      {customizerOpen && (
        <ProductCustomizerModal
          productTitle={product.title}
          initialTemplate={customization?.template ?? product.customizerTemplate}
          onClose={closeCustomizer}
          onApply={handleApplyCustomization}
        />
      )}
    </div>
  );
}

function StarGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor" aria-hidden="true">
      <path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5L6 .8Z" />
    </svg>
  );
}
