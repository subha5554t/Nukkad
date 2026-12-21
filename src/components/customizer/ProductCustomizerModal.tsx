"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { Palette, ShieldCheck, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CustomizerApplyPayload } from "@/components/customizer/ProductCustomizerCanvas";
import type { CustomizerTemplate } from "@/types/commerce";

const ProductCustomizerCanvas = dynamic(
  () =>
    import("@/components/customizer/ProductCustomizerCanvas").then(
      (mod) => mod.ProductCustomizerCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-10 text-muted">
        <span className="h-9 w-9 animate-spin rounded-full border-2 border-line border-t-primary" aria-hidden="true" />
        <p className="text-body-sm">Opening the design studio…</p>
      </div>
    ),
  },
);

export function ProductCustomizerModal({
  productTitle,
  initialTemplate,
  onClose,
  onApply,
}: {
  productTitle: string;
  initialTemplate: CustomizerTemplate;
  onClose: () => void;
  onApply: (payload: CustomizerApplyPayload) => void;
}) {
  const [template, setTemplate] = useState<CustomizerTemplate>(initialTemplate);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, []);

  const handleClose = useCallback(() => {
    onCloseRef.current();
  }, []);

  return createPortal(
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4">
      <motion.button
        type="button"
        aria-label="Close customizer"
        onClick={handleClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 cursor-pointer bg-navy/60 backdrop-blur-[2px]"
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="customizer-title"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 32 }}
        className="relative z-10 flex h-[min(94dvh,860px)] w-full max-w-5xl flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_24px_70px_rgba(7,18,53,0.35)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-soft text-primary">
              <Palette className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="customizer-title" className="truncate text-title-lg text-ink">
                Customize your design
              </h2>
              <p className="flex items-center gap-1.5 truncate text-caption text-muted">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                <span className="truncate">{productTitle}</span>
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close customizer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ProductCustomizerCanvas
          template={template}
          productTitle={productTitle}
          onTemplateChange={setTemplate}
          onCancel={handleClose}
          onApply={onApply}
        />
      </motion.div>
    </div>,
    document.body,
  );
}
