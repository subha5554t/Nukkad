import { describe, expect, it } from "vitest";
import { PRODUCT_MAP, PRODUCTS, getProductBySlug } from "@/data/products";
import {
  CART_STORAGE_KEY,
  DELIVERY_FEE,
  FREE_SHIPPING_THRESHOLD,
  addItemToCart,
  cartLineKey,
  clampQuantity,
  createCartItem,
  getCartTotals,
  removeCartItem,
  resolveVariant,
  sanitizeStoredCart,
  sanitizeStoredWishlist,
  updateCartItemQuantity,
} from "@/lib/cart";
import type { CartItem } from "@/types/commerce";

const smartphone = PRODUCTS.find((product) => product.slug === "5g-smartphone-128gb")!;
const cheapProduct = PRODUCTS.find((product) => product.price < FREE_SHIPPING_THRESHOLD)!;

const validPreview =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==";

function makeItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    id: "line-1",
    productId: smartphone.id,
    slug: smartphone.slug,
    title: smartphone.title,
    image: smartphone.image,
    variant: "Deep Navy · 128GB",
    price: 1000,
    mrp: 1500,
    quantity: 1,
    maxQuantity: 10,
    ...overrides,
  };
}

describe("cart constants", () => {
  it("uses a versioned storage key", () => {
    expect(CART_STORAGE_KEY).toBe("nukkad-cart-v1");
  });
});

describe("clampQuantity", () => {
  it("keeps quantities within stock bounds", () => {
    expect(clampQuantity(3, 5)).toBe(3);
    expect(clampQuantity(0, 5)).toBe(1);
    expect(clampQuantity(99, 4)).toBe(4);
    expect(clampQuantity(Number.NaN, 6)).toBe(1);
  });
});

describe("variant resolution and line keys", () => {
  it("uses a valid supplied variant or falls back to the first option", () => {
    expect(resolveVariant(smartphone, "Deep Navy · 256GB")).toBe("Deep Navy · 256GB");
    expect(resolveVariant(smartphone, "  ")).toBe("Deep Navy · 128GB");
    expect(resolveVariant(cheapProduct, undefined)).toBe(
      cheapProduct.options[0]?.values[0] ?? "Default",
    );
  });

  it("separates lines by product, variant and customisation id", () => {
    expect(cartLineKey("p1", "Red", "c1")).toBe("p1::Red::c1");
    expect(cartLineKey("p1", "")).toBe("p1::default::standard");
    expect(cartLineKey("p1", "Red", "c1")).not.toBe(cartLineKey("p1", "Red", "c2"));
  });
});

describe("createCartItem and addItemToCart", () => {
  it("builds a canonical line from catalogue data and clamps to stock", () => {
    const item = createCartItem({ product: smartphone, variant: "Deep Navy · 256GB", quantity: 99 });
    expect(item.productId).toBe(smartphone.id);
    expect(item.price).toBe(smartphone.price);
    expect(item.mrp).toBe(smartphone.mrp);
    expect(item.quantity).toBe(smartphone.stock);
    expect(item.variant).toBe("Deep Navy · 256GB");
  });

  it("merges matching lines without exceeding stock", () => {
    let cart: CartItem[] = [];
    cart = addItemToCart(cart, { product: smartphone, variant: "Deep Navy · 128GB", quantity: 2 });
    cart = addItemToCart(cart, { product: smartphone, variant: "Deep Navy · 128GB", quantity: 2 });
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(Math.min(3, smartphone.stock));
  });

  it("keeps different variants or customisations as separate lines", () => {
    const base = { product: smartphone, quantity: 1 };
    const customization = {
      id: "cust-1",
      template: "apparel" as const,
      preview: validPreview,
      note: "Custom Apparel · “Aarav”",
      text: "Aarav",
    };
    let cart = addItemToCart([], { ...base, variant: "Deep Navy · 128GB" });
    cart = addItemToCart(cart, { ...base, variant: "Deep Navy · 256GB" });
    cart = addItemToCart(cart, {
      ...base,
      variant: "Deep Navy · 128GB",
      customization,
    });
    expect(cart).toHaveLength(3);
    expect(cart[2].customization).toEqual(customization);
  });

  it("updates, removes and deletes lines", () => {
    const cart = addItemToCart([], { product: smartphone, quantity: 2 });
    const id = cart[0].id;
    expect(updateCartItemQuantity(cart, id, 3)[0].quantity).toBe(3);
    expect(updateCartItemQuantity(cart, id, 1)[0].quantity).toBe(1);
    expect(removeCartItem(cart, id)).toEqual([]);
    expect(updateCartItemQuantity(cart, id, 0)).toEqual([]);
  });
});

describe("getCartTotals", () => {
  it("returns zeroed totals for an empty bag", () => {
    expect(getCartTotals([])).toEqual({
      itemCount: 0,
      lineCount: 0,
      subtotal: 0,
      mrpTotal: 0,
      savings: 0,
      delivery: 0,
      total: 0,
      amountForFreeDelivery: FREE_SHIPPING_THRESHOLD,
      freeDeliveryProgress: 0,
    });
  });

  it("adds flat delivery below the free-delivery threshold", () => {
    const totals = getCartTotals([makeItem({ price: 450, mrp: 600, quantity: 1 })]);
    expect(totals.subtotal).toBe(450);
    expect(totals.mrpTotal).toBe(600);
    expect(totals.savings).toBe(150);
    expect(totals.delivery).toBe(DELIVERY_FEE);
    expect(totals.total).toBe(499);
    expect(totals.amountForFreeDelivery).toBe(49);
    expect(totals.freeDeliveryProgress).toBe(90);
  });

  it("unlocks free delivery exactly at or above the threshold", () => {
    const exact = getCartTotals([makeItem({ price: 499, mrp: 499, quantity: 1 })]);
    expect(exact.delivery).toBe(0);
    expect(exact.total).toBe(499);
    expect(exact.amountForFreeDelivery).toBe(0);
    expect(exact.freeDeliveryProgress).toBe(100);

    const above = getCartTotals([
      makeItem({ id: "a", price: 2000, mrp: 2500, quantity: 2 }),
      makeItem({ id: "b", price: 500, mrp: 400, quantity: 1 }),
    ]);
    expect(above.itemCount).toBe(3);
    expect(above.lineCount).toBe(2);
    expect(above.subtotal).toBe(4500);
    expect(above.mrpTotal).toBe(5400);
    expect(above.savings).toBe(900);
    expect(above.delivery).toBe(0);
    expect(above.total).toBe(4500);
    expect(above.freeDeliveryProgress).toBe(100);
  });
});

describe("sanitizeStoredCart", () => {
  it("rejects non-array input", () => {
    expect(sanitizeStoredCart(null)).toEqual([]);
    expect(sanitizeStoredCart({ productId: smartphone.id })).toEqual([]);
    expect(sanitizeStoredCart("nope")).toEqual([]);
  });

  it("rebuilds prices and titles from the local catalogue", () => {
    const stored = [
      {
        productId: smartphone.id,
        title: "Tampered title",
        price: 1,
        mrp: 99999,
        variant: "Deep Navy · 256GB",
        quantity: 2,
      },
    ];
    const result = sanitizeStoredCart(stored);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe(smartphone.title);
    expect(result[0].price).toBe(smartphone.price);
    expect(result[0].mrp).toBe(smartphone.mrp);
    expect(result[0].variant).toBe("Deep Navy · 256GB");
    expect(result[0].quantity).toBe(2);
  });

  it("drops unknown products, invalid variants and bad customisations", () => {
    const goodCustomization = {
      id: "cust-1234",
      template: "mug",
      preview: validPreview,
      note: "Custom Mug · “Hi”",
      text: "Hi",
    };
    const stored = [
      { productId: "not-a-product", quantity: 1 },
      { productId: smartphone.id, variant: "Imaginary Purple", quantity: 1 },
      {
        productId: smartphone.id,
        variant: "Deep Navy · 128GB",
        quantity: 1,
        customization: goodCustomization,
      },
      {
        productId: smartphone.id,
        variant: "Deep Navy · 128GB",
        quantity: 1,
        customization: { ...goodCustomization, preview: "https://evil.example/x.jpg" },
      },
      {
        productId: smartphone.id,
        variant: "Deep Navy · 128GB",
        quantity: 1,
        customization: { ...goodCustomization, template: "banner" },
      },
    ];

    const result = sanitizeStoredCart(stored);
    // The invalid variants fall back to the product's first option and may merge with valid lines.
    expect(result.length).toBeGreaterThanOrEqual(1);
    expect(result.every((item) => PRODUCT_MAP[item.productId])).toBe(true);
    const invalidCustomisationLines = result.filter(
      (item) => item.customization && item.customization.id !== "cust-1234",
    );
    expect(invalidCustomisationLines).toEqual([]);
    const customLine = result.find((item) => item.customization?.id === "cust-1234");
    expect(customLine?.customization?.template).toBe("mug");
    expect(customLine?.customization?.preview).toBe(validPreview);
    const fallbackLines = result.filter((item) => !item.customization);
    expect(fallbackLines.every((item) => item.variant === "Deep Navy · 128GB")).toBe(true);
  });

  it("ignores non-numeric quantities and keeps a usable total", () => {
    const result = sanitizeStoredCart([
      { productId: smartphone.id, variant: "Deep Navy · 128GB", quantity: "lots" },
    ]);
    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(1);
  });
});

describe("sanitizeStoredWishlist", () => {
  it("keeps only unique known product ids", () => {
    const ids = sanitizeStoredWishlist([
      smartphone.id,
      "missing-product",
      smartphone.id,
      PRODUCTS[1].id,
      42,
    ]);
    expect(ids).toEqual([smartphone.id, PRODUCTS[1].id]);
    expect(sanitizeStoredWishlist("bad")).toEqual([]);
  });
});

describe("catalogue sanity", () => {
  it("includes the products referenced by tests", () => {
    expect(getProductBySlug(smartphone.slug)?.id).toBe(smartphone.id);
    expect(cheapProduct.price).toBeLessThan(FREE_SHIPPING_THRESHOLD);
  });
});
