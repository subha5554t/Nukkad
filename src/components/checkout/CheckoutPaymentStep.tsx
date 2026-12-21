"use client";

import {
  ArrowLeft,
  Banknote,
  CreditCard,
  Info,
  Loader2,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { FormEvent } from "react";
import {
  formatCardNumber,
  formatExpiry,
  normalizeDigits,
  type PaymentInput,
  type PaymentMethod,
} from "@/lib/checkout";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  title: string;
  subtitle: string;
  detail: string;
  icon: typeof Smartphone;
}> = [
  {
    id: "upi",
    title: "UPI",
    subtitle: "GPay, PhonePe, Paytm, BHIM",
    detail: "Up to ₹100 cashback (sample offer)",
    icon: Smartphone,
  },
  {
    id: "card",
    title: "Credit / Debit card",
    subtitle: "Visa, Mastercard, RuPay, Amex",
    detail: "No-cost EMI above ₹5,000",
    icon: CreditCard,
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    subtitle: "Pay cash or UPI at your door",
    detail: "No extra fee",
    icon: Banknote,
  },
];

export function CheckoutPaymentStep({
  total,
  paymentMethod,
  paymentInput,
  errors,
  placingOrder,
  onMethodChange,
  onInputChange,
  onBack,
  onPlaceOrder,
}: {
  total: number;
  paymentMethod: PaymentMethod;
  paymentInput: PaymentInput;
  errors: Record<string, string>;
  placingOrder: boolean;
  onMethodChange: (method: PaymentMethod) => void;
  onInputChange: (field: keyof PaymentInput, value: string) => void;
  onBack: () => void;
  onPlaceOrder: () => void;
}) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!placingOrder) onPlaceOrder();
  }

  const activeOption = PAYMENT_OPTIONS.find((option) => option.id === paymentMethod) ?? PAYMENT_OPTIONS[0];
  const ActiveIcon = activeOption.icon;

  return (
    <section
      aria-labelledby="checkout-payment-heading"
      className="rounded-[20px] border border-line bg-white shadow-[0_10px_34px_rgba(11,27,77,0.06)]"
    >
      <div className="flex items-start gap-3 px-4 pt-5 pb-4 sm:px-6 sm:pt-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-soft text-primary">
          <LockKeyhole className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-label-sm tracking-[0.12em] text-primary uppercase">Step 3 of 3</p>
          <h2 id="checkout-payment-heading" className="text-headline-sm text-ink">
            Payment method
          </h2>
          <p className="mt-1 text-body-sm text-muted">
            Choose how you&apos;d like to pay. This is a demo checkout, so no real payment is
            collected.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="px-4 pb-1 sm:px-6">
        <div
          role="radiogroup"
          aria-labelledby="checkout-payment-heading"
          className="grid gap-3 md:grid-cols-3"
        >
          {PAYMENT_OPTIONS.map((option) => {
            const active = option.id === paymentMethod;
            return (
              <label
                key={option.id}
                className={cn(
                  "flex h-full cursor-pointer items-start gap-2.5 rounded-[16px] border p-3.5 transition-[border-color,background-color,box-shadow]",
                  active
                    ? "border-primary bg-[#F6F9FF] shadow-[0_6px_18px_rgba(36,87,245,0.1)] ring-1 ring-primary"
                    : "border-line bg-white hover:border-primary/45 hover:bg-page-bg",
                )}
              >
                <input
                  type="radio"
                  name="payment-method"
                  value={option.id}
                  checked={active}
                  onChange={() => onMethodChange(option.id)}
                  className="mt-2.5 h-4 w-4 shrink-0 accent-[#2457F5]"
                />
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] transition-colors",
                    active ? "bg-primary text-white" : "bg-soft text-primary",
                  )}
                >
                  <option.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-body-sm font-bold text-ink">{option.title}</span>
                  <span className="mt-0.5 block text-caption text-muted">{option.subtitle}</span>
                  <span className="mt-1.5 block text-[11px] leading-snug font-semibold text-primary">
                    {option.detail}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <div className="mt-4 rounded-[16px] border border-line bg-page-bg p-4 sm:p-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-white text-primary shadow-[0_1px_4px_rgba(11,27,77,0.08)]">
              <ActiveIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="text-title-lg text-ink">
              {paymentMethod === "upi" && "Pay with UPI"}
              {paymentMethod === "card" && "Pay with card"}
              {paymentMethod === "cod" && "Cash on Delivery"}
            </h3>
          </div>

          {paymentMethod === "upi" && (
            <div className="mt-4">
              <label htmlFor="checkout-upi" className="mb-1.5 block text-label-sm font-semibold text-ink">
                UPI ID
              </label>
              <input
                id="checkout-upi"
                name="upi-id"
                type="text"
                inputMode="email"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={254}
                placeholder="yourname@okhdfcbank"
                value={paymentInput.upiId}
                onChange={(event) => onInputChange("upiId", event.target.value.replace(/\s/g, ""))}
                aria-invalid={Boolean(errors.upiId)}
                aria-describedby={errors.upiId ? "checkout-upi-error" : "checkout-upi-hint"}
                className="field h-12"
              />
              {errors.upiId ? (
                <p id="checkout-upi-error" role="alert" className="mt-1.5 text-caption font-semibold text-sale">
                  {errors.upiId}
                </p>
              ) : (
                <p id="checkout-upi-hint" className="mt-1.5 text-caption text-muted">
                  Demo mode: try a format like <span className="font-semibold text-ink">yourname@okhdfcbank</span>.
                  No collect request is sent.
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-caption text-muted">Works with</span>
                {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                  <span
                    key={app}
                    className="rounded-full border border-line bg-white px-2.5 py-1 text-caption font-semibold text-ink"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="mt-4">
              <div className="grid gap-3.5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
                <div>
                  <label htmlFor="checkout-card-number" className="mb-1.5 block text-label-sm font-semibold text-ink">
                    Card number
                  </label>
                  <input
                    id="checkout-card-number"
                    name="card-number"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={23}
                    placeholder="1234 5678 9012 3456"
                    value={paymentInput.cardNumber}
                    onChange={(event) => onInputChange("cardNumber", formatCardNumber(event.target.value))}
                    aria-invalid={Boolean(errors.cardNumber)}
                    aria-describedby={
                      errors.cardNumber ? "checkout-card-number-error" : "checkout-card-hint"
                    }
                    className="field h-12 tabular-nums"
                  />
                  {errors.cardNumber && (
                    <p id="checkout-card-number-error" role="alert" className="mt-1.5 text-caption font-semibold text-sale">
                      {errors.cardNumber}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="checkout-card-name" className="mb-1.5 block text-label-sm font-semibold text-ink">
                    Name on card
                  </label>
                  <input
                    id="checkout-card-name"
                    name="card-name"
                    type="text"
                    autoComplete="off"
                    maxLength={60}
                    placeholder="As printed on card"
                    value={paymentInput.cardName}
                    onChange={(event) => onInputChange("cardName", event.target.value)}
                    aria-invalid={Boolean(errors.cardName)}
                    aria-describedby={errors.cardName ? "checkout-card-name-error" : undefined}
                    className="field h-12"
                  />
                  {errors.cardName && (
                    <p id="checkout-card-name-error" role="alert" className="mt-1.5 text-caption font-semibold text-sale">
                      {errors.cardName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="checkout-card-expiry" className="mb-1.5 block text-label-sm font-semibold text-ink">
                    Expiry date
                  </label>
                  <input
                    id="checkout-card-expiry"
                    name="card-expiry"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={5}
                    placeholder="MM/YY"
                    value={paymentInput.expiry}
                    onChange={(event) => onInputChange("expiry", formatExpiry(event.target.value))}
                    aria-invalid={Boolean(errors.expiry)}
                    aria-describedby={errors.expiry ? "checkout-card-expiry-error" : undefined}
                    className="field h-12 tabular-nums"
                  />
                  {errors.expiry && (
                    <p id="checkout-card-expiry-error" role="alert" className="mt-1.5 text-caption font-semibold text-sale">
                      {errors.expiry}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="checkout-card-cvv" className="mb-1.5 block text-label-sm font-semibold text-ink">
                    CVV
                  </label>
                  <input
                    id="checkout-card-cvv"
                    name="card-cvv"
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={4}
                    placeholder="3 or 4 digits"
                    value={paymentInput.cvv}
                    onChange={(event) => onInputChange("cvv", normalizeDigits(event.target.value).slice(0, 4))}
                    aria-invalid={Boolean(errors.cvv)}
                    aria-describedby={errors.cvv ? "checkout-card-cvv-error" : undefined}
                    className="field h-12 tabular-nums"
                  />
                  {errors.cvv && (
                    <p id="checkout-card-cvv-error" role="alert" className="mt-1.5 text-caption font-semibold text-sale">
                      {errors.cvv}
                    </p>
                  )}
                </div>
              </div>
              <p id="checkout-card-hint" className="mt-3 flex items-start gap-1.5 text-caption text-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Demo mode: try test card{" "}
                  <span className="font-semibold text-ink tabular-nums">4111 1111 1111 1111</span>{" "}
                  with a future expiry and any 3-digit CVV. Card details stay in memory on this page
                  and are never saved or transmitted.
                </span>
              </p>
            </div>
          )}

          {paymentMethod === "cod" && (
            <div className="mt-3.5 space-y-2 text-body-sm text-muted">
              <p>
                Pay in cash or by UPI when your order arrives. Please keep exact change handy for a
                smooth handover.
              </p>
              <p className="flex items-start gap-1.5 text-caption">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                Available on eligible pincodes with no extra charge. You&apos;ll receive a
                confirmation SMS before dispatch.
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-line pt-4 pb-4 sm:flex-row sm:items-center sm:justify-between sm:pb-5">
          <button
            type="button"
            onClick={onBack}
            disabled={placingOrder}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-label-lg text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to address
          </button>

          <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
            <button
              type="submit"
              disabled={placingOrder}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-label-lg font-bold text-white shadow-[0_8px_20px_rgba(36,87,245,0.22)] transition-colors hover:bg-primary-hover active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
            >
              {placingOrder ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Confirming your order…
                </>
              ) : (
                <>
                  <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                  Place order · {formatINR(total)}
                </>
              )}
            </button>
            <p className="flex items-center gap-1.5 text-caption text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Demo checkout — no real payment is collected.
            </p>
          </div>
        </div>
      </form>
    </section>
  );
}
