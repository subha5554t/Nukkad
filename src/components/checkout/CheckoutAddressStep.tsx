"use client";

import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Home,
  MapPin,
  Plus,
  Save,
  X,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  EMPTY_ADDRESS_FORM,
  addressFromForm,
  normalizeDigits,
  validateAddressForm,
  type Address,
  type AddressFormValues,
  type AddressLabel,
} from "@/lib/checkout";
import { cn } from "@/lib/cn";

const FIELD_ORDER: Array<keyof AddressFormValues> = [
  "name",
  "phone",
  "pincode",
  "line1",
  "city",
  "state",
];

const FIELD_IDS: Record<keyof AddressFormValues, string> = {
  label: "address-label",
  name: "address-name",
  phone: "address-phone",
  pincode: "address-pincode",
  line1: "address-line1",
  line2: "address-line2",
  city: "address-city",
  state: "address-state",
};

const LABEL_OPTIONS: Array<{ value: AddressLabel; icon: typeof Home }> = [
  { value: "Home", icon: Home },
  { value: "Work", icon: Briefcase },
  { value: "Other", icon: MapPin },
];

function formatIndianMobile(phone: string): string {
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

function sanitizeMobileInput(value: string): string {
  let digits = normalizeDigits(value);
  if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

function labelIcon(label: AddressLabel) {
  return LABEL_OPTIONS.find((option) => option.value === label)?.icon ?? MapPin;
}

export function CheckoutAddressStep({
  addresses,
  selectedId,
  onSelectAddress,
  onAddAddress,
  onBack,
  onProceed,
}: {
  addresses: Address[];
  selectedId: string | null;
  onSelectAddress: (id: string) => void;
  onAddAddress: (address: Address) => void;
  onBack: () => void;
  onProceed: () => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<AddressFormValues>(EMPTY_ADDRESS_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof AddressFormValues, string>>>({});

  function updateField<K extends keyof AddressFormValues>(field: K, value: AddressFormValues[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    if (field !== "label" && errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function closeForm() {
    setShowForm(false);
    setErrors({});
    setForm(EMPTY_ADDRESS_FORM);
  }

  function handleAddAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateAddressForm(form);
    setErrors(result.errors);
    if (!result.valid) {
      const firstInvalid = FIELD_ORDER.find((field) => result.errors[field]);
      if (firstInvalid) document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }
    const newAddress = addressFromForm(form, `addr-${Date.now().toString(36)}`);
    onAddAddress(newAddress);
    setForm(EMPTY_ADDRESS_FORM);
    setErrors({});
    setShowForm(false);
  }

  return (
    <section
      aria-labelledby="checkout-address-heading"
      className="rounded-[20px] border border-line bg-white shadow-[0_10px_34px_rgba(11,27,77,0.06)]"
    >
      <div className="flex items-start gap-3 px-4 pt-5 pb-4 sm:px-6 sm:pt-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-soft text-primary">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-label-sm tracking-[0.12em] text-primary uppercase">Step 2 of 3</p>
          <h2 id="checkout-address-heading" className="text-headline-sm text-ink">
            Delivery address
          </h2>
          <p className="mt-1 text-body-sm text-muted">
            Choose where you&apos;d like your order delivered. You can add a new address too.
          </p>
        </div>
      </div>

      <div className="px-4 pb-1 sm:px-6">
        <div
          role="radiogroup"
          aria-labelledby="checkout-address-heading"
          className="grid gap-3 sm:grid-cols-2"
        >
          {addresses.map((address) => {
            const selected = address.id === selectedId;
            const LabelIcon = labelIcon(address.label);
            return (
              <label
                key={address.id}
                className={cn(
                  "flex cursor-pointer gap-3 rounded-[16px] border p-4 transition-[border-color,background-color,box-shadow]",
                  selected
                    ? "border-primary bg-[#F6F9FF] shadow-[0_6px_18px_rgba(36,87,245,0.1)] ring-1 ring-primary"
                    : "border-line bg-white hover:border-primary/45 hover:bg-page-bg",
                )}
              >
                <input
                  type="radio"
                  name="delivery-address"
                  value={address.id}
                  checked={selected}
                  onChange={() => {
                    onSelectAddress(address.id);
                    if (showForm) closeForm();
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#2457F5]"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-label-lg font-bold text-ink">
                      {address.name}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold",
                        selected ? "bg-primary text-white" : "bg-soft text-primary",
                      )}
                    >
                      <LabelIcon className="h-3 w-3" aria-hidden="true" />
                      {address.label}
                    </span>
                  </span>
                  <span className="mt-2 block text-body-sm text-muted">
                    {address.line1}
                    {address.line2 ? `, ${address.line2}` : ""}
                  </span>
                  <span className="block text-body-sm text-muted">
                    {address.city}, {address.state} —{" "}
                    <span className="font-semibold text-ink tabular-nums">{address.pincode}</span>
                  </span>
                  <span className="mt-1.5 block text-caption text-muted tabular-nums">
                    {formatIndianMobile(address.phone)}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <button
          type="button"
          aria-expanded={showForm}
          aria-controls="new-address-form"
          onClick={() => {
            if (showForm) closeForm();
            else setShowForm(true);
          }}
          className={cn(
            "mt-3.5 inline-flex h-11 items-center gap-2 rounded-full border border-dashed px-5 text-label-lg font-semibold transition-colors",
            showForm
              ? "border-line bg-page-bg text-ink hover:border-primary/40"
              : "border-primary/45 bg-white text-primary hover:bg-soft",
          )}
        >
          {showForm ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              Close address form
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add new address
            </>
          )}
        </button>

        {showForm && (
          <form
            id="new-address-form"
            onSubmit={handleAddAddress}
            noValidate
            className="mt-4 rounded-[16px] border border-line bg-page-bg p-4 sm:p-5"
          >
            <h3 className="text-title-lg text-ink">Add a new address</h3>
            <p className="mt-0.5 text-caption text-muted">
              Used for this order only. We don&apos;t save it to your account.
            </p>

            <div className="mt-4">
              <span className="block text-label-sm font-semibold text-ink">Save as</span>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Address label">
                {LABEL_OPTIONS.map((option) => {
                  const active = form.label === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField("label", option.value)}
                      className={cn(
                        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-label-sm font-semibold transition-colors",
                        active
                          ? "border-primary bg-primary text-white"
                          : "border-line bg-white text-muted hover:border-primary/50 hover:text-ink",
                      )}
                    >
                      <option.icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {option.value}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor={FIELD_IDS.name} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  Full name
                </label>
                <input
                  id={FIELD_IDS.name}
                  name="name"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. Aarav Sharma"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${FIELD_IDS.name}-error` : undefined}
                  className="field"
                />
                {errors.name && (
                  <p id={`${FIELD_IDS.name}-error`} role="alert" className="mt-1 text-caption font-semibold text-sale">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={FIELD_IDS.phone} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  Mobile number
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-body-sm font-semibold text-muted">
                    +91
                  </span>
                  <input
                    id={FIELD_IDS.phone}
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="98300 12345"
                    value={form.phone}
                    onChange={(event) => updateField("phone", sanitizeMobileInput(event.target.value))}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? `${FIELD_IDS.phone}-error` : undefined}
                    className="field pl-12 tabular-nums"
                  />
                </div>
                {errors.phone && (
                  <p id={`${FIELD_IDS.phone}-error`} role="alert" className="mt-1 text-caption font-semibold text-sale">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={FIELD_IDS.line1} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  Flat, house no., building, street
                </label>
                <input
                  id={FIELD_IDS.line1}
                  name="line1"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. 14B Park Street, 2nd Floor"
                  value={form.line1}
                  onChange={(event) => updateField("line1", event.target.value)}
                  aria-invalid={Boolean(errors.line1)}
                  aria-describedby={errors.line1 ? `${FIELD_IDS.line1}-error` : undefined}
                  className="field"
                />
                {errors.line1 && (
                  <p id={`${FIELD_IDS.line1}-error`} role="alert" className="mt-1 text-caption font-semibold text-sale">
                    {errors.line1}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={FIELD_IDS.line2} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  Area, landmark <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id={FIELD_IDS.line2}
                  name="line2"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. Near Park Circus Crossing"
                  value={form.line2}
                  onChange={(event) => updateField("line2", event.target.value)}
                  className="field"
                />
              </div>

              <div>
                <label htmlFor={FIELD_IDS.city} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  City
                </label>
                <input
                  id={FIELD_IDS.city}
                  name="city"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. Kolkata"
                  value={form.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? `${FIELD_IDS.city}-error` : undefined}
                  className="field"
                />
                {errors.city && (
                  <p id={`${FIELD_IDS.city}-error`} role="alert" className="mt-1 text-caption font-semibold text-sale">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={FIELD_IDS.state} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  State
                </label>
                <input
                  id={FIELD_IDS.state}
                  name="state"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. West Bengal"
                  value={form.state}
                  onChange={(event) => updateField("state", event.target.value)}
                  aria-invalid={Boolean(errors.state)}
                  aria-describedby={errors.state ? `${FIELD_IDS.state}-error` : undefined}
                  className="field"
                />
                {errors.state && (
                  <p id={`${FIELD_IDS.state}-error`} role="alert" className="mt-1 text-caption font-semibold text-sale">
                    {errors.state}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={FIELD_IDS.pincode} className="mb-1.5 block text-label-sm font-semibold text-ink">
                  Pincode
                </label>
                <input
                  id={FIELD_IDS.pincode}
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={6}
                  placeholder="6-digit pincode"
                  value={form.pincode}
                  onChange={(event) =>
                    updateField("pincode", normalizeDigits(event.target.value).slice(0, 6))
                  }
                  aria-invalid={Boolean(errors.pincode)}
                  aria-describedby={errors.pincode ? `${FIELD_IDS.pincode}-error` : undefined}
                  className="field tabular-nums"
                />
                {errors.pincode && (
                  <p id={`${FIELD_IDS.pincode}-error`} role="alert" className="mt-1 text-caption font-semibold text-sale">
                    {errors.pincode}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeForm}
                className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-5 text-label-lg text-ink transition-colors hover:bg-soft"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-label-lg font-bold text-white transition-colors hover:bg-primary-hover"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save and deliver here
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-label-lg text-ink transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to bag
        </button>
        <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
          <button
            type="button"
            onClick={onProceed}
            disabled={!selectedId}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-label-lg font-bold text-white shadow-[0_8px_20px_rgba(36,87,245,0.22)] transition-colors hover:bg-primary-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
          >
            Continue to payment
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {!selectedId && (
            <p className="text-caption text-muted">Select or add a delivery address to continue.</p>
          )}
        </div>
      </div>
    </section>
  );
}
