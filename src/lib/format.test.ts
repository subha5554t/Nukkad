import { describe, expect, it } from "vitest";
import { discountPercent, formatCountdown, formatINR, formatNumber } from "@/lib/format";

describe("formatINR", () => {
  it("formats whole rupee amounts with Indian grouping and the rupee sign", () => {
    expect(formatINR(14999)).toBe("₹14,999");
    expect(formatINR(1234567)).toBe("₹12,34,567");
    expect(formatINR(0)).toBe("₹0");
  });

  it("rounds fractional values to whole rupees", () => {
    expect(formatINR(999.6)).toBe("₹1,000");
  });
});

describe("formatNumber", () => {
  it("uses Indian digit grouping", () => {
    expect(formatNumber(3410)).toBe("3,410");
    expect(formatNumber(1234567)).toBe("12,34,567");
  });
});

describe("discountPercent", () => {
  it("calculates the rounded discount off MRP", () => {
    expect(discountPercent(14999, 19999)).toBe(25);
    expect(discountPercent(4999, 7999)).toBe(38);
  });

  it("returns zero when there is no discount or MRP is invalid", () => {
    expect(discountPercent(1000, 1000)).toBe(0);
    expect(discountPercent(1200, 1000)).toBe(0);
    expect(discountPercent(500, 0)).toBe(0);
  });
});

describe("formatCountdown", () => {
  it("splits seconds into padded h/m/s parts", () => {
    expect(formatCountdown(3661)).toEqual({ hours: "01", minutes: "01", seconds: "01" });
    expect(formatCountdown(0)).toEqual({ hours: "00", minutes: "00", seconds: "00" });
  });

  it("clamps negative values to zero and floors fractional seconds", () => {
    expect(formatCountdown(-30)).toEqual({ hours: "00", minutes: "00", seconds: "00" });
    expect(formatCountdown(59.9)).toEqual({ hours: "00", minutes: "00", seconds: "59" });
  });
});
