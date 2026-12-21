import { describe, expect, it } from "vitest";
import {
  EMPTY_ADDRESS_FORM,
  EMPTY_PAYMENT_INPUT,
  SAMPLE_ADDRESSES,
  addressFromForm,
  formatCardNumber,
  formatExpiry,
  generateOrderId,
  getPaymentSummary,
  isValidCardNumber,
  isValidCvv,
  isValidExpiry,
  isValidMobile,
  isValidPincode,
  isValidUpiId,
  luhnCheck,
  normalizeDigits,
  validateAddressForm,
  validatePayment,
  type AddressFormValues,
  type PaymentInput,
} from "@/lib/checkout";

function futureExpiry(offsetYears = 2): string {
  const now = new Date();
  const year = String((now.getFullYear() + offsetYears) % 100).padStart(2, "0");
  return `12/${year}`;
}

function validCardInput(overrides: Partial<PaymentInput> = {}): PaymentInput {
  return {
    ...EMPTY_PAYMENT_INPUT,
    cardNumber: "4111 1111 1111 1111",
    cardName: "Aarav Sharma",
    expiry: futureExpiry(),
    cvv: "123",
    ...overrides,
  };
}

describe("basic validators", () => {
  it("normalizes digits", () => {
    expect(normalizeDigits("+91 98300-12345")).toBe("919830012345");
    expect(normalizeDigits("abc")).toBe("");
  });

  it("validates Indian pincodes", () => {
    expect(isValidPincode("700001")).toBe(true);
    expect(isValidPincode("110001")).toBe(true);
    expect(isValidPincode("012345")).toBe(false);
    expect(isValidPincode("70000")).toBe(false);
    expect(isValidPincode("7000011")).toBe(false);
    expect(isValidPincode("70000a")).toBe(false);
  });

  it("validates Indian mobile numbers with optional country code", () => {
    expect(isValidMobile("9830012345")).toBe(true);
    expect(isValidMobile("+91 98300 12345")).toBe(true);
    expect(isValidMobile("919830012345")).toBe(true);
    expect(isValidMobile("5830012345")).toBe(false);
    expect(isValidMobile("983001234")).toBe(false);
    expect(isValidMobile("98300123456")).toBe(false);
  });

  it("validates UPI IDs", () => {
    expect(isValidUpiId("aarav.sharma@okhdfcbank")).toBe(true);
    expect(isValidUpiId("aarav_99@ybl")).toBe(true);
    expect(isValidUpiId("a@bank")).toBe(false);
    expect(isValidUpiId("aarav@")).toBe(false);
    expect(isValidUpiId("@okaxis")).toBe(false);
    expect(isValidUpiId("aarav sharma@okaxis")).toBe(false);
  });
});

describe("card helpers", () => {
  it("checks Luhn validity and length", () => {
    expect(luhnCheck("4242 4242 4242 4242")).toBe(true);
    expect(luhnCheck("4111 1111 1111 1111")).toBe(true);
    expect(luhnCheck("4111 1111 1111 1112")).toBe(false);
    expect(luhnCheck("41111")).toBe(false);
    expect(isValidCardNumber("5555 5555 5555 4444")).toBe(true);
    expect(isValidCardNumber("5555 5555 5555 4445")).toBe(false);
  });

  it("formats card numbers in groups of four up to 19 digits", () => {
    expect(formatCardNumber("4111111111111111")).toBe("4111 1111 1111 1111");
    expect(formatCardNumber("4111-1111 1111")).toBe("4111 1111 1111");
    expect(formatCardNumber("12345678901234567890123")).toBe("1234 5678 9012 3456 789");
  });

  it("formats expiry as MM/YY", () => {
    expect(formatExpiry("1229")).toBe("12/29");
    expect(formatExpiry("12/29")).toBe("12/29");
    expect(formatExpiry("1")).toBe("1");
    expect(formatExpiry("123456")).toBe("12/34");
  });

  it("accepts cards through the last day of their printed expiry month", () => {
    const now = new Date(2026, 11, 21, 12, 0, 0);
    expect(isValidExpiry("12/26", now)).toBe(true);
    expect(isValidExpiry("01/27", now)).toBe(true);
    expect(isValidExpiry("11/26", now)).toBe(false);
    expect(isValidExpiry("13/30", now)).toBe(false);
    expect(isValidExpiry("00/30", now)).toBe(false);
    expect(isValidExpiry("12/2040", now)).toBe(false);
    expect(isValidExpiry("12/47", now)).toBe(false);
  });

  it("validates 3 or 4 digit CVVs", () => {
    expect(isValidCvv("123")).toBe(true);
    expect(isValidCvv("1234")).toBe(true);
    expect(isValidCvv("12")).toBe(false);
    expect(isValidCvv("12a")).toBe(false);
  });
});

describe("address validation", () => {
  const validForm: AddressFormValues = {
    label: "Home",
    name: "Aarav Sharma",
    phone: "9830012345",
    pincode: "700016",
    line1: "14B Park Street, 2nd Floor",
    line2: "Near Park Circus Crossing",
    city: "Kolkata",
    state: "West Bengal",
  };

  it("accepts a complete address form", () => {
    expect(validateAddressForm(validForm)).toEqual({ valid: true, errors: {} });
  });

  it("reports every invalid field", () => {
    const result = validateAddressForm({ ...EMPTY_ADDRESS_FORM, line2: "" });
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors).sort()).toEqual([
      "city",
      "line1",
      "name",
      "phone",
      "pincode",
      "state",
    ]);
    expect(result.errors.phone).toMatch(/10-digit/);
    expect(result.errors.pincode).toMatch(/6-digit/);
  });

  it("rejects invalid phone prefixes and malformed pincodes", () => {
    const result = validateAddressForm({
      ...validForm,
      phone: "1234567890",
      pincode: "012345",
    });
    expect(result.errors.phone).toBeDefined();
    expect(result.errors.pincode).toBeDefined();
  });

  it("builds a clean address from the form and omits empty optional fields", () => {
    const address = addressFromForm(
      { ...validForm, name: "  Aarav Sharma  ", phone: "+91 98300 12345", line2: "   " },
      "addr-test",
    );
    expect(address).toEqual({
      id: "addr-test",
      label: "Home",
      name: "Aarav Sharma",
      phone: "9830012345",
      line1: "14B Park Street, 2nd Floor",
      city: "Kolkata",
      state: "West Bengal",
      pincode: "700016",
    });
    expect("line2" in address).toBe(false);
  });

  it("ships valid sample addresses", () => {
    expect(SAMPLE_ADDRESSES.length).toBeGreaterThanOrEqual(2);
    for (const address of SAMPLE_ADDRESSES) {
      expect(isValidPincode(address.pincode)).toBe(true);
      expect(isValidMobile(address.phone)).toBe(true);
    }
  });
});

describe("validatePayment", () => {
  it("requires a valid UPI ID for UPI payments", () => {
    expect(validatePayment("upi", EMPTY_PAYMENT_INPUT).upiId).toBeDefined();
    expect(validatePayment("upi", { ...EMPTY_PAYMENT_INPUT, upiId: "bad@" }).upiId).toBeDefined();
    expect(validatePayment("upi", { ...EMPTY_PAYMENT_INPUT, upiId: "aarav@okhdfcbank" })).toEqual(
      {},
    );
  });

  it("validates all card fields for card payments", () => {
    expect(validatePayment("card", EMPTY_PAYMENT_INPUT)).toMatchObject({
      cardNumber: expect.any(String),
      cardName: expect.any(String),
      expiry: expect.any(String),
      cvv: expect.any(String),
    });
    expect(validatePayment("card", validCardInput())).toEqual({});
    expect(validatePayment("card", validCardInput({ cardNumber: "4111 1111 1111 1112" })).cardNumber)
      .toBeDefined();
    expect(validatePayment("card", validCardInput({ expiry: "11/20" })).expiry).toBeDefined();
    expect(validatePayment("card", validCardInput({ cvv: "1" })).cvv).toBeDefined();
    expect(validatePayment("card", validCardInput({ cardName: "A" })).cardName).toBeDefined();
  });

  it("needs no extra fields for Cash on Delivery", () => {
    expect(validatePayment("cod", EMPTY_PAYMENT_INPUT)).toEqual({});
  });
});

describe("payment summary and order ids", () => {
  it("never exposes the full card number or CVV", () => {
    const input = validCardInput();
    const summary = getPaymentSummary("card", input);
    expect(summary).toBe("Card ending 1111");
    expect(summary).not.toContain("4111 1111 1111");
    expect(summary).not.toContain("123");
  });

  it("summarises UPI and COD payments", () => {
    expect(getPaymentSummary("upi", { ...EMPTY_PAYMENT_INPUT, upiId: "Aarav@OKHDFCBANK" })).toBe(
      "UPI · aarav@okhdfcbank",
    );
    expect(getPaymentSummary("cod", EMPTY_PAYMENT_INPUT)).toBe("Cash on Delivery");
  });

  it("generates order ids with the NKD prefix", () => {
    for (let index = 0; index < 10; index += 1) {
      expect(generateOrderId()).toMatch(/^NKD-[A-Z0-9]{9}$/);
    }
  });
});
