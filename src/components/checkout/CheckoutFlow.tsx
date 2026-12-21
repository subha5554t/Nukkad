"use client";

import Link from "next/link";
import {
  ChevronRight,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckoutAddressStep } from "@/components/checkout/CheckoutAddressStep";
import { CheckoutBagStep } from "@/components/checkout/CheckoutBagStep";
import { CheckoutConfirmation } from "@/components/checkout/CheckoutConfirmation";
import { CheckoutPaymentStep } from "@/components/checkout/CheckoutPaymentStep";
import { CheckoutStepper, type CheckoutStep } from "@/components/checkout/CheckoutStepper";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { useCart } from "@/components/providers/CartProvider";
import {
  EMPTY_PAYMENT_INPUT,
  SAMPLE_ADDRESSES,
  generateOrderId,
  getPaymentSummary,
  normalizeDigits,
  validatePayment,
  type Address,
  type PaymentInput,
  type PaymentMethod,
  type PlacedOrder,
} from "@/lib/checkout";

const PAYMENT_FIELD_IDS: Record<keyof PaymentInput, string> = {
  upiId: "checkout-upi",
  cardNumber: "checkout-card-number",
  cardName: "checkout-card-name",
  expiry: "checkout-card-expiry",
  cvv: "checkout-card-cvv",
};

const QUICK_LINKS = [
  { href: "/category/mobiles", label: "Mobiles" },
  { href: "/fashion", label: "Fashion" },
  { href: "/grocery", label: "Grocery" },
  { href: "/beauty", label: "Beauty" },
  { href: "/kitchen", label: "Home & kitchen" },
];

function CheckoutSkeleton() {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading your bag and checkout details…</span>
      <div className="skeleton h-[76px] rounded-[18px]" aria-hidden="true" />
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_350px]" aria-hidden="true">
        <div className="skeleton h-[420px] rounded-[20px]" />
        <div className="skeleton h-[360px] rounded-[20px]" />
      </div>
    </div>
  );
}

function EmptyBag() {
  return (
    <div className="rounded-[24px] border border-line bg-white px-5 py-12 text-center shadow-[0_10px_34px_rgba(11,27,77,0.06)] sm:px-8 sm:py-16">
      <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-soft text-primary">
        <ShoppingBag className="h-9 w-9" aria-hidden="true" />
      </span>
      <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-page-bg px-3 py-1 text-caption font-semibold text-muted">
        <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        3-step secure checkout
      </p>
      <h2 className="mt-3 text-headline-lg text-ink text-balance">Your bag is empty</h2>
      <p className="mx-auto mt-2.5 max-w-md text-body-sm text-muted">
        Add a few everyday essentials to your bag and come back here to check out in under a minute.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-label-lg font-bold text-white shadow-[0_8px_20px_rgba(36,87,245,0.22)] transition-colors hover:bg-primary-hover"
        >
          Start shopping
        </Link>
        <Link
          href="/deals"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-6 text-label-lg font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
        >
          <Tag className="h-4 w-4" aria-hidden="true" />
          Explore today&apos;s deals
        </Link>
      </div>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {QUICK_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-line bg-page-bg px-3.5 py-1.5 text-label-sm font-semibold text-muted transition-colors hover:border-primary/40 hover:bg-soft hover:text-primary"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CheckoutFlow() {
  const {
    items,
    totals,
    hydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [addresses, setAddresses] = useState<Address[]>(() => [...SAMPLE_ADDRESSES]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    SAMPLE_ADDRESSES[0]?.id ?? null,
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [paymentInput, setPaymentInput] = useState<PaymentInput>(EMPTY_PAYMENT_INPUT);
  const [paymentErrors, setPaymentErrors] = useState<Record<string, string>>({});
  const [placingOrder, setPlacingOrder] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const flowTopRef = useRef<HTMLDivElement>(null);
  const placingRef = useRef(false);
  const placingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (placingTimerRef.current) clearTimeout(placingTimerRef.current);
    };
  }, []);

  const selectedAddress = useMemo(
    () => addresses.find((address) => address.id === selectedAddressId) ?? null,
    [addresses, selectedAddressId],
  );
  const activeStep: CheckoutStep = items.length === 0 && step !== 1 ? 1 : step;

  const scrollToFlowTop = useCallback((smooth = true) => {
    const element = flowTopRef.current;
    if (!element) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = Math.max(0, window.scrollY + element.getBoundingClientRect().top - 88);
    window.scrollTo({ top, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
  }, []);

  const goToStep = useCallback(
    (next: CheckoutStep) => {
      setStep(next);
      window.requestAnimationFrame(() => scrollToFlowTop(true));
    },
    [scrollToFlowTop],
  );

  const handleSelectAddress = useCallback((id: string) => {
    setSelectedAddressId(id);
  }, []);

  const handleAddAddress = useCallback((address: Address) => {
    setAddresses((current) => [...current, address]);
    setSelectedAddressId(address.id);
  }, []);

  const handlePaymentMethodChange = useCallback((method: PaymentMethod) => {
    setPaymentMethod(method);
    setPaymentErrors({});
  }, []);

  const handlePaymentInputChange = useCallback((field: keyof PaymentInput, value: string) => {
    setPaymentInput((current) => ({ ...current, [field]: value }));
    setPaymentErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (placingRef.current) return;
    if (!selectedAddress) {
      setStep(2);
      return;
    }

    const validationErrors = validatePayment(paymentMethod, paymentInput);
    setPaymentErrors(validationErrors);
    const firstInvalid = (Object.keys(PAYMENT_FIELD_IDS) as Array<keyof PaymentInput>).find(
      (field) => validationErrors[field],
    );
    if (firstInvalid) {
      window.requestAnimationFrame(() => {
        document.getElementById(PAYMENT_FIELD_IDS[firstInvalid])?.focus();
      });
      return;
    }

    placingRef.current = true;
    setPlacingOrder(true);

    const addressSnapshot: Address = { ...selectedAddress };
    const paymentSummary = getPaymentSummary(paymentMethod, paymentInput);
    const itemsSnapshot = items.map((item) => ({ ...item }));
    const totalsSnapshot = { ...totals };

    placingTimerRef.current = setTimeout(() => {
      placingRef.current = false;
      placingTimerRef.current = null;
      setPlacingOrder(false);
      setPaymentErrors({});
      setPaymentInput(EMPTY_PAYMENT_INPUT);
      setPlacedOrder({
        id: generateOrderId(),
        items: itemsSnapshot,
        totals: totalsSnapshot,
        address: addressSnapshot,
        paymentMethod,
        paymentSummary,
        placedAt: new Date().toISOString(),
      });
      clearCart();
      window.requestAnimationFrame(() => scrollToFlowTop(false));
    }, 700);
  }, [clearCart, items, paymentInput, paymentMethod, scrollToFlowTop, selectedAddress, totals]);

  const paymentPreview = useMemo(() => {
    if (paymentMethod === "cod") return "Cash on Delivery";
    if (paymentMethod === "upi") {
      const upiId = paymentInput.upiId.trim().toLowerCase();
      return upiId ? `UPI · ${upiId}` : "UPI";
    }
    const digits = normalizeDigits(paymentInput.cardNumber);
    return digits.length >= 4 ? `Card ending ${digits.slice(-4)}` : "Credit / Debit card";
  }, [paymentInput.cardNumber, paymentInput.upiId, paymentMethod]);

  const showLiveCheckout = hydrated && !placedOrder && items.length > 0;

  return (
    <div ref={flowTopRef} id="checkout-flow" className="container-nukkad scroll-mt-[92px] pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        {placedOrder ? (
          <>
            <span className="text-muted">Checkout</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-ink" aria-current="page">
              Order confirmed
            </span>
          </>
        ) : (
          <span className="font-semibold text-ink" aria-current="page">
            Checkout
          </span>
        )}
      </nav>

      <div className="mt-4 mb-6 flex flex-col gap-4 md:mb-7 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-label-sm tracking-[0.12em] text-primary uppercase">
            <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
            {placedOrder ? "Order confirmed" : "100% secure checkout"}
          </p>
          <h1 className="text-display-md mt-1.5 text-ink text-balance">Secure checkout</h1>
          <p className="mt-2.5 text-body-md text-muted">
            {placedOrder
              ? "Your order is confirmed. Here's everything you need to know."
              : "Review your bag, choose a delivery address and pay the way you like — in three quick steps."}
          </p>
        </div>

        {!placedOrder && (
          <ul className="flex flex-wrap gap-2" aria-label="Checkout assurances">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-caption font-semibold text-ink">
              <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
              Genuine products
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-caption font-semibold text-ink">
              <RotateCcw className="h-4 w-4 text-primary" aria-hidden="true" />
              7-day easy returns
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-primary/35 bg-white px-3 py-1.5 text-caption font-semibold text-muted">
              Demo checkout
            </li>
          </ul>
        )}
      </div>

      {!hydrated ? (
        <CheckoutSkeleton />
      ) : placedOrder ? (
        <CheckoutConfirmation order={placedOrder} />
      ) : items.length === 0 ? (
        <EmptyBag />
      ) : (
        <>
          <CheckoutStepper step={activeStep} onStepSelect={goToStep} canSelectAddress />

          <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-6">
            <div className="min-w-0">
              {activeStep === 1 && (
                <CheckoutBagStep
                  items={items}
                  totals={totals}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                  onProceed={() => goToStep(2)}
                />
              )}

              {activeStep === 2 && (
                <CheckoutAddressStep
                  addresses={addresses}
                  selectedId={selectedAddressId}
                  onSelectAddress={handleSelectAddress}
                  onAddAddress={handleAddAddress}
                  onBack={() => goToStep(1)}
                  onProceed={() => {
                    if (selectedAddressId) goToStep(3);
                  }}
                />
              )}

              {activeStep === 3 && (
                <CheckoutPaymentStep
                  total={totals.total}
                  paymentMethod={paymentMethod}
                  paymentInput={paymentInput}
                  errors={paymentErrors}
                  placingOrder={placingOrder}
                  onMethodChange={handlePaymentMethodChange}
                  onInputChange={handlePaymentInputChange}
                  onBack={() => goToStep(2)}
                  onPlaceOrder={handlePlaceOrder}
                />
              )}
            </div>

            <div className="lg:sticky lg:top-[92px]">
              <CheckoutSummary
                items={items}
                totals={totals}
                address={activeStep >= 2 ? selectedAddress : null}
                paymentSummary={activeStep === 3 ? paymentPreview : undefined}
              />
            </div>
          </div>

          {showLiveCheckout && activeStep === 1 && (
            <p className="mt-4 text-center text-caption text-muted">
              Prices include all taxes. Offers shown on product pages are illustrative and not
              auto-applied to your bag total.
            </p>
          )}
        </>
      )}
    </div>
  );
}
