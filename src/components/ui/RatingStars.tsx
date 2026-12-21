import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function RatingStars({
  rating,
  size = 14,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  const safe = Math.max(0, Math.min(5, rating));
  const percent = (safe / 5) * 100;

  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center", className)}
      role="img"
      aria-label={`${safe.toFixed(1)} out of 5 stars`}
    >
      <span className="flex items-center text-[#D5DBE8]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} width={size} height={size} fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 flex items-center overflow-hidden text-rating"
        style={{ width: `${percent}%` }}
        aria-hidden="true"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            width={size}
            height={size}
            fill="currentColor"
            strokeWidth={0}
            className="shrink-0"
          />
        ))}
      </span>
    </span>
  );
}
