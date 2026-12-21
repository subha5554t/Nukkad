"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tag } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/cn";

export function CategoryBar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Departments" className="bg-navy text-white">
      <div className="container-nukkad">
        <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto">
          {CATEGORIES.map((category) => {
            const isActive =
              pathname === `/category/${category.slug}` ||
              (category.storefrontPath !== undefined &&
                pathname === category.storefrontPath);
            return (
              <li key={category.slug} className="shrink-0">
                <Link
                  href={`/category/${category.slug}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex h-12 items-center rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-white/12 text-white"
                      : "text-white/80 hover:bg-white/8 hover:text-white",
                  )}
                >
                  {category.label.replace(" & Skincare", " & Beauty")}
                </Link>
              </li>
            );
          })}
          <li className="order-first shrink-0 md:order-last">
            <Link
              href="/deals"
              aria-current={pathname === "/deals" ? "page" : undefined}
              className={cn(
                "inline-flex h-12 items-center gap-1.5 rounded-full px-3 text-[13px] font-bold whitespace-nowrap text-action transition-colors hover:bg-white/8",
                pathname === "/deals" && "bg-white/10",
              )}
            >
              <Tag className="h-4 w-4" aria-hidden="true" />
              Deals
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
