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
import { WISHLIST_STORAGE_KEY, sanitizeStoredWishlist } from "@/lib/cart";

interface WishlistContextValue {
  ids: string[];
  count: number;
  hydrated: boolean;
  has: (productId: string) => boolean;
  toggle: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const idsRef = useRef<string[]>([]);

  useEffect(() => {
    let cancelled = false;

    const hydrateFromStorage = () => {
      if (cancelled) return;
      let loaded: string[] = [];
      try {
        const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
        loaded = raw ? sanitizeStoredWishlist(JSON.parse(raw)) : [];
      } catch {
        loaded = [];
      }
      idsRef.current = loaded;
      setIds(loaded);
      setHydrated(true);
    };

    // Hydration reads browser-only storage after mount so server HTML stays empty.
    queueMicrotask(hydrateFromStorage);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== WISHLIST_STORAGE_KEY) return;
      try {
        const next = event.newValue ? sanitizeStoredWishlist(JSON.parse(event.newValue)) : [];
        idsRef.current = next;
        setIds(next);
      } catch {
        // Ignore malformed updates from other tabs.
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Storage may be unavailable in private mode — keep in-memory state working.
    }
  }, [ids, hydrated]);

  const toggle = useCallback((productId: string): boolean => {
    const current = idsRef.current;
    const exists = current.includes(productId);
    const next = exists ? current.filter((id) => id !== productId) : [...current, productId];
    idsRef.current = next;
    setIds(next);
    return !exists;
  }, []);

  const value = useMemo<WishlistContextValue>(
    () => ({
      ids,
      count: ids.length,
      hydrated,
      has: (productId: string) => ids.includes(productId),
      toggle,
    }),
    [ids, hydrated, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
