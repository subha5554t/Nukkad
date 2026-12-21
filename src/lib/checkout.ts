import type { CartTotals } from "@/lib/cart";
import type { CartItem } from "@/types/commerce";

export type PaymentMethod = "upi" | "card" | "cod";

export interface PlacedOrder {
  id: string;
  items: CartItem[];
  totals: CartTotals;
  address: Address;
  paymentMethod: PaymentMethod;
  paymentSummary: string;
  placedAt: string;
}

export type AddressLabel = "Home" | "Work" | "Other";

export interface Address {
  id: string;
  label: AddressLabel;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface AddressFormValues {
  label: AddressLabel;
  name: string;
  phone: string;
  pincode: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
}

export interface PaymentInput {
  upiId: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
}

export const EMPTY_ADDRESS_FORM: AddressFormValues = {
  label: "Home",
  name: "",
  phone: "",
  pincode: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
};

export const EMPTY_PAYMENT_INPUT: PaymentInput = {
  upiId: "",
  cardNumber: "",
  cardName: "",
  expiry: "",
  cvv: "",
};

export const SAMPLE_ADDRESSES: Address[] = [
  {
    id: "addr-home",
    label: "Home",
    name: "Aarav Sharma",
    phone: "9830012345",
    line1: "14B Park Street, 2nd Floor",
    line2: "Near Park Circus Crossing",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700016",
  },
  {
    id: "addr-work",
    label: "Work",
    name: "Aarav Sharma",
    phone: "9830012345",
    line1: "Prestige Tech Park, Outer Ring Road",
    line2: "Kadubeesanahalli",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560103",
  },
];

export function normalizeDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function isValidPincode(value: string): boolean {
  return /^[1-9][0-9]{5}$/.test(value.trim());
}

export function isValidMobile(value: string): boolean {
  const digits = normalizeDigits(value);
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9][0-9]{9}$/.test(local);
}

export function isValidUpiId(value: string): boolean {
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(value.trim());
}

export function luhnCheck(cardNumber: string): boolean {
  const digits = normalizeDigits(cardNumber);
  if (digits.length < 12 || digits.length > 19) return false;
  let sum = 0;
  let doubleDigit = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = digits.charCodeAt(index) - 48;
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return sum % 10 === 0;
}

export function isValidCardNumber(value: string): boolean {
  return luhnCheck(value);
}

export function formatCardNumber(value: string): string {
  const digits = normalizeDigits(value).slice(0, 19);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

export function formatExpiry(value: string): string {
  const digits = normalizeDigits(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function isValidExpiry(value: string, now: Date = new Date()): boolean {
  const match = /^(0[1-9]|1[0-2])\/([0-9]{2})$/.exec(value.trim());
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (year > now.getFullYear() + 20) return false;
  // Cards are valid through the last day of the printed month.
  const lastValidDay = new Date(year, month, 0, 23, 59, 59, 999);
  return lastValidDay.getTime() >= now.getTime();
}

export function isValidCvv(value: string): boolean {
  return /^[0-9]{3,4}$/.test(value.trim());
}

export function validateAddressForm(values: AddressFormValues): {
  valid: boolean;
  errors: Partial<Record<keyof AddressFormValues, string>>;
} {
  const errors: Partial<Record<keyof AddressFormValues, string>> = {};
  const name = values.name.trim();
  const phone = normalizeDigits(values.phone);
  const localPhone = phone.length === 12 && phone.startsWith("91") ? phone.slice(2) : phone;
  const pincode = values.pincode.trim();
  const line1 = values.line1.trim();
  const city = values.city.trim();
  const state = values.state.trim();

  if (name.length < 2) errors.name = "Enter your full name.";
  if (!/^[6-9][0-9]{9}$/.test(localPhone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (!isValidPincode(pincode)) {
    errors.pincode = "Enter a valid 6-digit pincode. It can't start with 0.";
  }
  if (line1.length < 5) errors.line1 = "Enter your house number, street and area.";
  if (city.length < 2) errors.city = "Enter your city.";
  if (state.length < 2) errors.state = "Enter your state.";

  return { valid: Object.keys(errors).length === 0, errors };
}

export function addressFromForm(values: AddressFormValues, id: string): Address {
  const phone = normalizeDigits(values.phone);
  const localPhone = phone.length === 12 && phone.startsWith("91") ? phone.slice(2) : phone;
  const line2 = values.line2.trim();
  return {
    id,
    label: values.label,
    name: values.name.trim(),
    phone: localPhone,
    line1: values.line1.trim(),
    ...(line2 ? { line2 } : {}),
    city: values.city.trim(),
    state: values.state.trim(),
    pincode: values.pincode.trim(),
  };
}

export function validatePayment(
  method: PaymentMethod,
  input: PaymentInput,
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (method === "upi") {
    const upiId = input.upiId.trim();
    if (!upiId) errors.upiId = "Enter your UPI ID.";
    else if (!isValidUpiId(upiId)) {
      errors.upiId = "Enter a valid UPI ID, like yourname@okhdfcbank.";
    }
  }
  if (method === "card") {
    const digits = normalizeDigits(input.cardNumber);
    if (!digits) errors.cardNumber = "Enter your card number.";
    else if (!isValidCardNumber(digits)) errors.cardNumber = "Enter a valid card number.";
    if (input.cardName.trim().length < 2) errors.cardName = "Enter the name on your card.";
    if (!input.expiry.trim()) errors.expiry = "Enter expiry as MM/YY.";
    else if (!isValidExpiry(input.expiry)) {
      errors.expiry = "Enter a valid future expiry as MM/YY.";
    }
    if (!isValidCvv(input.cvv)) errors.cvv = "Enter the 3 or 4 digit CVV.";
  }
  return errors;
}

export function getPaymentSummary(method: PaymentMethod, input: PaymentInput): string {
  if (method === "upi") return `UPI · ${input.upiId.trim().toLowerCase()}`;
  if (method === "card") {
    const digits = normalizeDigits(input.cardNumber);
    return `Card ending ${digits.slice(-4)}`;
  }
  return "Cash on Delivery";
}

export function generateOrderId(): string {
  const timePart = Date.now().toString(36).toUpperCase().slice(-6);
  const randomPart = Math.random()
    .toString(36)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(2, 5)
    .padEnd(3, "0");
  return `NKD-${timePart}${randomPart}`;
}
