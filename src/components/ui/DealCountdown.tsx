"use client";

import { Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import { formatCountdown } from "@/lib/format";

function secondsUntilMidnight(): number {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
}

export function DealCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(secondsUntilMidnight());
    const frame = window.requestAnimationFrame(update);
    const timer = window.setInterval(update, 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  const parts = remaining === null ? null : formatCountdown(remaining);

  return (
    <div className="flex items-center gap-2.5" aria-label="Time left in today's deals">
      <span className="hidden items-center gap-1.5 text-label-sm text-muted sm:inline-flex">
        <Clock3 className="h-4 w-4 text-sale" aria-hidden="true" />
        Ends in
      </span>
      <div className="flex items-center gap-1 text-label-sm tabular-nums" aria-live="off">
        {parts ? (
          <>
            <span className="min-w-[34px] rounded-[8px] bg-navy px-1.5 py-1 text-center text-white">
              {parts.hours}
              <span className="ml-0.5 text-[10px] font-medium text-white/70">h</span>
            </span>
            <span className="px-0.5 text-ink">:</span>
            <span className="min-w-[34px] rounded-[8px] bg-navy px-1.5 py-1 text-center text-white">
              {parts.minutes}
              <span className="ml-0.5 text-[10px] font-medium text-white/70">m</span>
            </span>
            <span className="px-0.5 text-ink">:</span>
            <span className="min-w-[34px] rounded-[8px] bg-navy px-1.5 py-1 text-center text-white">
              {parts.seconds}
              <span className="ml-0.5 text-[10px] font-medium text-white/70">s</span>
            </span>
          </>
        ) : (
          <span className="rounded-full bg-soft px-3 py-1.5 text-muted">--h : --m : --s</span>
        )}
      </div>
    </div>
  );
}
