"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  CART_STORAGE_KEY,
  addItemToCart,
  getCartTotals,
  removeCartItem,
  sanitizeStoredCart,
  updateCartItemQuantity,
  type CartTotals,
} from "@/lib/cart";
import type { AddToCartInput, CartItem } from "@/types/commerce";

export interface CartToastState {
  id: number;
  title: string;
  message: string;
  image?: string;
}

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  hydrated: boolean;
  isDrawerOpen: boolean;
  toast: CartToastState | null;
  addItem: (input: AddToCartInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<CartToastState | null>(null);
  const itemsRef = useRef<CartItem[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastCounter = useRef(0);

  useEffect(() => {
    let cancelled = false;

    const hydrateFromStorage = () => {
      if (cancelled) return;
      let loaded: CartItem[] = [];
      try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        loaded = raw ? sanitizeStoredCart(JSON.parse(raw)) : [];
      } catch {
        loaded = [];
      }
      itemsRef.current = loaded;
      setItems(loaded);
      setHydrated(true);
    };

    // Hydration reads browser-only storage after mount so server HTML stays empty.
    queueMicrotask(hydrateFromStorage);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== CART_STORAGE_KEY) return;
      try {
        const next = event.newValue ? sanitizeStoredCart(JSON.parse(event.newValue)) : [];
        itemsRef.current = next;
        setItems(next);
      } catch {
        // Ignore malformed updates from other tabs.
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Quota or private browsing: keep the in-memory bag working.
    }
  }, [items, hydrated]);

  const addItem = useCallback((input: AddToCartInput) => {
    const next = addItemToCart(itemsRef.current, input);
    itemsRef.current = next;
    setItems(next);

    toastCounter.current += 1;
    const quantityPrefix = input.quantity && input.quantity > 1 ? `${input.quantity} × ` : "";
    const detailParts = [
      input.variant ? `${quantityPrefix}${input.variant}` : "",
      input.customization ? "Custom design attached" : "",
    ].filter(Boolean);
    setToast({
      id: toastCounter.current,
      title: input.product.title,
      message: detailParts.length > 0 ? `${detailParts.join(" · ")} · Added to bag` : "Added to bag",
      image: input.customization?.preview || input.product.image,
    });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const removeItem = useCallback((id: string) => {
    const next = removeCartItem(itemsRef.current, id);
    itemsRef.current = next;
    setItems(next);
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const next = updateCartItemQuantity(itemsRef.current, id, quantity);
    itemsRef.current = next;
    setItems(next);
  }, []);

  const clearCart = useCallback(() => {
    itemsRef.current = [];
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => {
    setToast(null);
    setIsDrawerOpen(true);
  }, []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isDrawerOpen]);

  const totals = useMemo(() => getCartTotals(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      hydrated,
      isDrawerOpen,
      toast,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openDrawer,
      closeDrawer,
      dismissToast,
    }),
    [
      items,
      totals,
      hydrated,
      isDrawerOpen,
      toast,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      openDrawer,
      closeDrawer,
      dismissToast,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
