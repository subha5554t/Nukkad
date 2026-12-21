"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function CartToast() {
  const { toast, dismissToast, openDrawer } = useCart();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-4 bottom-[92px] z-[65] flex justify-center md:inset-x-auto md:right-6 md:bottom-6 md:justify-end"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="pointer-events-auto w-full md:w-[380px]"
          >
            <GlassPanel
              tone="lightStrong"
              rounded="card"
              className="flex items-center gap-3 p-3 pr-2.5"
            >
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[9px] border border-line bg-white">
                {toast.image && (
                  <Image
                    src={toast.image}
                    alt=""
                    fill
                    sizes="44px"
                    unoptimized={toast.image.startsWith("data:")}
                    className="object-cover"
                  />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-label-sm font-bold text-ink">Added to bag</p>
                <p className="truncate text-caption text-muted">{toast.title}</p>
                <p className="truncate text-caption text-muted">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={openDrawer}
                className="shrink-0 rounded-full bg-primary px-3.5 py-2 text-label-sm font-bold text-white transition-colors hover:bg-primary-hover"
              >
                View bag
              </button>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={dismissToast}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/70 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </GlassPanel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
