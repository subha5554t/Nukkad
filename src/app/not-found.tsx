import Link from "next/link";
import { ArrowRight, Compass, Home, Search } from "lucide-react";

const SUGGESTIONS = [
  { href: "/category/mobiles", label: "Mobiles & electronics" },
  { href: "/fashion", label: "Fashion" },
  { href: "/kitchen", label: "Home & kitchen" },
  { href: "/beauty", label: "Beauty & skincare" },
  { href: "/grocery", label: "Grocery & pantry" },
  { href: "/deals", label: "Deals of the day" },
];

export default function NotFound() {
  return (
    <div className="container-nukkad pt-8 pb-4 sm:pt-12">
      <div className="mx-auto max-w-2xl rounded-[24px] border border-line bg-white px-5 py-12 text-center shadow-[0_10px_34px_rgba(11,27,77,0.06)] sm:px-10 sm:py-16">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-soft text-primary">
          <Compass className="h-9 w-9" aria-hidden="true" />
        </span>
        <p className="mt-5 text-label-sm font-bold tracking-[0.16em] text-primary uppercase">
          404 · Page not found
        </p>
        <h1 className="mt-2.5 text-display-md text-ink text-balance">
          This corner of the nukkad is empty.
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-body-md text-muted text-pretty">
          The page you&apos;re looking for may have moved, or the link might be mistyped. Let&apos;s
          get you back to something good to shop.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-label-lg font-bold text-white shadow-[0_8px_20px_rgba(36,87,245,0.22)] transition-colors hover:bg-primary-hover"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/search"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-6 text-label-lg font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search products
          </Link>
        </div>

        <div className="mt-8 border-t border-line pt-6">
          <p className="text-caption font-semibold tracking-[0.08em] text-muted uppercase">
            Popular places to start
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-page-bg px-3.5 py-1.5 text-label-sm font-semibold text-ink transition-colors hover:border-primary/45 hover:bg-soft hover:text-primary"
              >
                {item.label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
