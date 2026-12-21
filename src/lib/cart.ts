import { PRODUCT_MAP } from "@/data/products";
import type {
  AddToCartInput,
  CartCustomization,
  CartItem,
  CustomizerTemplate,
  Product,
} from "@/types/commerce";

export const CART_STORAGE_KEY = "nukkad-cart-v1";
export const WISHLIST_STORAGE_KEY = "nukkad-wishlist-v1";
export const FREE_SHIPPING_THRESHOLD = 499;
export const DELIVERY_FEE = 49;
export const MAX_CART_LINES = 40;

const PREVIEW_DATA_PATTERN = /^data:image\/(?:jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/;
const ALLOWED_TEMPLATES: CustomizerTemplate[] = ["apparel", "mug", "package"];

export function cartLineKey(productId: string, variant: string, customizationId?: string): string {
  return `${productId}::${variant || "default"}::${customizationId || "standard"}`;
}

export function getVariantCombinations(product: Product): string[] {
  const options = product.options
    .map((option) => option.values.map((value) => value.trim()).filter(Boolean))
    .filter((values) => values.length > 0);
  if (options.length === 0) return ["Default"];

  const combinations = options.reduce<string[]>(
    (acc, values) => acc.flatMap((prefix) => values.map((value) => `${prefix} · ${value}`)),
    [""],
  );
  return combinations.map((combination) => combination.replace(/^ · /, "").slice(0, 64));
}

export function resolveVariant(product: Product, variant?: string): string {
  const cleaned = variant?.trim().slice(0, 64);
  const combinations = getVariantCombinations(product);
  if (cleaned && combinations.includes(cleaned)) return cleaned;
  return combinations[0] ?? "Default";
}

export function createCartItem(input: AddToCartInput): CartItem {
  const { product, customization } = input;
  const variant = resolveVariant(product, input.variant);
  const quantity = clampQuantity(input.quantity ?? 1, product.stock);
  return {
    id: cartLineKey(product.id, variant, customization?.id),
    productId: product.id,
    slug: product.slug,
    title: product.title,
    image: product.image,
    variant,
    price: product.price,
    mrp: product.mrp,
    quantity,
    maxQuantity: Math.max(1, product.stock),
    customization,
  };
}

export function clampQuantity(quantity: number, max: number): number {
  const safeMax = Math.max(1, Math.floor(max));
  const safeQuantity = Number.isFinite(quantity) ? Math.floor(quantity) : 1;
  return Math.min(safeMax, Math.max(1, safeQuantity));
}

export function addItemToCart(items: CartItem[], input: AddToCartInput): CartItem[] {
  const nextItem = createCartItem(input);
  const existingIndex = items.findIndex((item) => item.id === nextItem.id);

  if (existingIndex === -1) {
    return [...items, nextItem].slice(-MAX_CART_LINES);
  }

  return items.map((item, index) =>
    index === existingIndex
      ? { ...item, quantity: clampQuantity(item.quantity + nextItem.quantity, nextItem.maxQuantity) }
      : item,
  );
}

export function updateCartItemQuantity(items: CartItem[], id: string, quantity: number): CartItem[] {
  if (quantity <= 0) return items.filter((item) => item.id !== id);
  return items.map((item) =>
    item.id === id ? { ...item, quantity: clampQuantity(quantity, item.maxQuantity) } : item,
  );
}

export function removeCartItem(items: CartItem[], id: string): CartItem[] {
  return items.filter((item) => item.id !== id);
}

export interface CartTotals {
  itemCount: number;
  lineCount: number;
  subtotal: number;
  mrpTotal: number;
  savings: number;
  delivery: number;
  total: number;
  amountForFreeDelivery: number;
  freeDeliveryProgress: number;
}

export function getCartTotals(items: CartItem[]): CartTotals {
  const lineCount = items.length;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
  const delivery =
    subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE;
  const amountForFreeDelivery = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  return {
    itemCount,
    lineCount,
    subtotal,
    mrpTotal,
    savings: Math.max(0, mrpTotal - subtotal),
    delivery,
    total: subtotal + delivery,
    amountForFreeDelivery,
    freeDeliveryProgress: Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeCustomization(value: unknown): CartCustomization | undefined {
  if (!isRecord(value)) return undefined;
  const { id, template, preview, note, text } = value;
  if (typeof id !== "string" || id.length < 3 || id.length > 80) return undefined;
  if (typeof template !== "string" || !ALLOWED_TEMPLATES.includes(template as CustomizerTemplate)) {
    return undefined;
  }
  if (
    typeof preview !== "string" ||
    preview.length > 700_000 ||
    !PREVIEW_DATA_PATTERN.test(preview)
  ) {
    return undefined;
  }
  return {
    id,
    template: template as CustomizerTemplate,
    preview,
    note: typeof note === "string" ? note.trim().slice(0, 120) : "Customised item",
    text: typeof text === "string" ? text.trim().slice(0, 40) : "",
  };
}

/**
 * localStorage is user-editable, so prices and titles are always rebuilt from
 * the local catalogue instead of being trusted from storage.
 */
export function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  let result: CartItem[] = [];

  for (const entry of raw.slice(0, MAX_CART_LINES * 2)) {
    if (!isRecord(entry)) continue;
    const productId = typeof entry.productId === "string" ? entry.productId : "";
    const product = PRODUCT_MAP[productId];
    if (!product) continue;

    const customization = sanitizeCustomization(entry.customization);
    const rawVariant = typeof entry.variant === "string" ? entry.variant : undefined;
    const validVariant = resolveVariant(product, rawVariant);
    const quantity =
      typeof entry.quantity === "number" && Number.isFinite(entry.quantity)
        ? Math.floor(entry.quantity)
        : 1;

    result = addItemToCart(result, {
      product,
      variant: validVariant,
      quantity: Math.max(1, quantity),
      customization,
    });
  }

  return result.slice(-MAX_CART_LINES);
}

export function sanitizeStoredWishlist(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  for (const entry of raw) {
    if (typeof entry === "string" && PRODUCT_MAP[entry]) seen.add(entry);
    if (seen.size >= 80) break;
  }
  return Array.from(seen);
}
