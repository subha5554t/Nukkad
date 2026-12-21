"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type CheckoutStep = 1 | 2 | 3;

const STEPS: Array<{ id: CheckoutStep; label: string; hint: string }> = [
  { id: 1, label: "Bag", hint: "Review your items" },
  { id: 2, label: "Address", hint: "Where it ships" },
  { id: 3, label: "Payment", hint: "Pay securely" },
];

export function CheckoutStepper({
  step,
  onStepSelect,
  canSelectAddress = true,
}: {
  step: CheckoutStep;
  onStepSelect: (step: CheckoutStep) => void;
  canSelectAddress?: boolean;
}) {
  return (
    <nav aria-label="Checkout progress" className="rounded-[18px] border border-line bg-white p-3 shadow-card sm:p-4">
      <ol className="grid grid-cols-3 gap-2 sm:gap-3">
        {STEPS.map((item, index) => {
          const active = item.id === step;
          const completed = item.id < step;
          const reachable = completed && (item.id === 1 || canSelectAddress);
          const isLast = index === STEPS.length - 1;

          return (
            <li key={item.id} className="min-w-0">
              <button
                type="button"
                onClick={() => {
                  if (reachable) onStepSelect(item.id);
                }}
                disabled={!reachable}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-1.5 rounded-[12px] px-1 py-1.5 text-center transition-colors sm:flex-row sm:gap-3 sm:px-2.5 sm:text-left",
                  reachable && "hover:bg-soft",
                  !reachable && "cursor-default",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-label-lg font-bold tabular-nums transition-colors sm:h-10 sm:w-10",
                    active && "border-primary bg-primary text-white shadow-[0_4px_12px_rgba(36,87,245,0.28)]",
                    completed && "border-soft bg-soft text-primary",
                    !active && !completed && "border-line bg-page-bg text-muted",
                  )}
                >
                  {completed ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" /> : item.id}
                </span>
                <span className="min-w-0 sm:flex-1">
                  <span
                    className={cn(
                      "block text-label-sm sm:truncate sm:text-body-sm sm:font-semibold",
                      active && "font-bold text-ink",
                      completed && "font-bold text-ink",
                      !active && !completed && "font-medium text-muted",
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "hidden truncate text-caption sm:block",
                      active ? "text-primary" : "text-muted",
                    )}
                  >
                    {active ? item.hint : completed ? "Completed" : item.hint}
                  </span>
                </span>
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden h-0.5 w-5 shrink-0 rounded-full lg:block xl:w-10",
                      completed ? "bg-primary/35" : "bg-line",
                    )}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
