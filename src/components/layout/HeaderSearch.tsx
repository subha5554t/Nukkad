"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, TrendingUp } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { CATEGORIES } from "@/data/categories";
import { POPULAR_SEARCHES } from "@/data/offers";
import { formatINR } from "@/lib/format";
import { searchProducts } from "@/lib/search";
import type { CategorySlug } from "@/types/commerce";

type CategoryFilter = CategorySlug | "all";

export function HeaderSearch({
  mobile = false,
  autoFocus = false,
  onNavigate,
  className,
}: {
  mobile?: boolean;
  autoFocus?: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [open, setOpen] = useState(false);

  const trimmed = query.trim();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    return searchProducts(trimmed, category, 5);
  }, [trimmed, category]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (autoFocus) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
  }, [autoFocus]);

  function closeAndNotify() {
    setOpen(false);
    inputRef.current?.blur();
    onNavigate?.();
  }

  function goToSearch(rawQuery: string) {
    const q = rawQuery.trim();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category !== "all") params.set("category", category);
    router.push(`/search${params.size > 0 ? `?${params.toString()}` : ""}`);
    closeAndNotify();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    goToSearch(query);
  }

  return (
    <div ref={rootRef} className={`relative ${className ?? ""}`}>
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex h-11 items-center rounded-full border border-line bg-white p-1 pl-1 shadow-[0_1px_2px_rgba(11,27,77,0.05)] transition-[border-color,box-shadow] focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/12"
      >
        <label htmlFor={`${id}-category`} className="sr-only">
          Search within category
        </label>
        <select
          id={`${id}-category`}
          value={category}
          onChange={(event) => setCategory(event.target.value as CategoryFilter)}
          className="h-8 hidden max-w-[92px] cursor-pointer rounded-full border-0 bg-transparent pr-1 pl-2.5 text-label-sm text-muted outline-none sm:block"
        >
          <option value="all">All</option>
          {CATEGORIES.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.label.split(" & ")[0]}
            </option>
          ))}
        </select>
        <span
          className={`mx-1 hidden h-5 w-px bg-line sm:block ${mobile ? "sm:hidden" : ""}`}
          aria-hidden="true"
        />
        <label htmlFor={`${id}-input`} className="sr-only">
          Search products
        </label>
        <input
          ref={inputRef}
          id={`${id}-input`}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              inputRef.current?.blur();
            }
          }}
          placeholder="Search phones, fashion, kitchen…"
          autoComplete="off"
          enterKeyHint="search"
          className="min-w-0 flex-1 border-0 bg-transparent px-2 text-body-sm text-ink outline-none placeholder:text-muted/80"
        />
        <button
          type="submit"
          aria-label="Search products"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-action px-3 text-label-sm font-bold text-ink transition-[background-color,transform] hover:bg-action-hover active:scale-[0.97] active:bg-action-pressed"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className={mobile ? "sr-only" : "hidden sm:inline"}>Search</span>
        </button>
      </form>

      {open && (
        <GlassPanel
          tone="lightStrong"
          rounded="panel"
          className="absolute top-[calc(100%+8px)] right-0 left-0 z-[60] p-3"
        >
          {!trimmed ? (
            <>
              <p className="px-2 pb-1.5 text-label-sm text-muted">Popular searches</p>
              <ul className="flex flex-col">
                {POPULAR_SEARCHES.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => {
                        setQuery(item.query);
                        document.getElementById(`${id}-input`)?.focus();
                        setOpen(false);
                        router.push(`/search?q=${encodeURIComponent(item.query)}`);
                        closeAndNotify();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-[10px] px-2 py-2 text-left text-body-sm text-ink transition-colors hover:bg-soft"
                    >
                      <TrendingUp className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      <span className="line-clamp-1">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="px-2 pb-1.5 text-label-sm text-muted">
                {matches.length > 0 ? "Products" : "No quick matches"}
              </p>
              {matches.length > 0 ? (
                <ul className="flex flex-col">
                  {matches.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => {
                          router.push(`/product/${product.slug}`);
                          closeAndNotify();
                        }}
                        className="flex w-full items-center gap-3 rounded-[10px] px-2 py-2 text-left transition-colors hover:bg-soft"
                      >
                        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[8px] border border-line bg-white">
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-body-sm font-semibold text-ink">
                            {product.title}
                          </span>
                          <span className="block text-caption text-muted">
                            {product.brand} · {product.subcategory}
                          </span>
                        </span>
                        <span className="shrink-0 text-label-sm font-bold text-ink tabular-nums">
                          {formatINR(product.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-2 pb-2 text-body-sm text-muted">
                  Try “headphones”, “kurta” or “dinner set”.
                </p>
              )}
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => goToSearch(query)}
                className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-[10px] bg-soft px-3 py-2.5 text-label-sm text-primary transition-colors hover:bg-[#DCE6FF]"
              >
                <span className="truncate">Search all results for “{trimmed}”</span>
                <span aria-hidden="true">→</span>
              </button>
            </>
          )}
        </GlassPanel>
      )}
    </div>
  );
}
