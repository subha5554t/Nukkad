"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Flame } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { DEPARTMENT_TILES, MEGA_MENU_GROUPS } from "@/data/categories";

export function MegaMenu({
  onNavigate,
  panelRef,
}: {
  onNavigate: () => void;
  panelRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <motion.div
      id="mega-menu-panel"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute inset-x-0 top-full z-[60] pt-2"
    >
      <div className="container-nukkad pointer-events-none">
        <div ref={panelRef} className="pointer-events-auto lg:max-w-[900px]">
          <GlassPanel
            tone="lightStrong"
            rounded="panel"
            className="max-h-[calc(100dvh-140px)] overflow-y-auto p-4 sm:p-5"
          >
            <div className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 sm:gap-6">
              {MEGA_MENU_GROUPS.map((group) => (
                <div key={group.heading}>
                  <Link
                    href={group.href}
                    onClick={onNavigate}
                    className="inline-flex items-center gap-1 text-title-md text-ink transition-colors hover:text-primary"
                  >
                    {group.heading}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <ul className="mt-3 space-y-2">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={onNavigate}
                          className="text-body-sm text-muted transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line/80 pt-4">
              <span className="mr-1 inline-flex items-center gap-1.5 text-label-sm text-muted">
                <Flame className="h-4 w-4 text-sale" aria-hidden="true" />
                Trending:
              </span>
              {DEPARTMENT_TILES.slice(0, 6).map((tile) => (
                <Link
                  key={tile.slug}
                  href={tile.href}
                  onClick={onNavigate}
                  className="rounded-full bg-soft px-3 py-1.5 text-label-sm text-ink transition-colors hover:bg-primary hover:text-white"
                >
                  {tile.label}
                </Link>
              ))}
              <Link
                href="/deals"
                onClick={onNavigate}
                className="ml-auto text-label-sm font-bold text-primary transition-colors hover:text-primary-hover"
              >
                Shop today&apos;s deals →
              </Link>
            </div>
          </GlassPanel>
        </div>
      </div>
    </motion.div>
  );
}
