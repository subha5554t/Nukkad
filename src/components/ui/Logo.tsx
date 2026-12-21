import { cn } from "@/lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[11px] bg-primary shadow-[0_6px_16px_rgba(36,87,245,0.28)]",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
        <path
          d="M10.5 25.5V14.2c0-1.1.9-2 2-2h1.2c.7 0 1.3.3 1.7.9l5.9 8.6v-7.5h3.2v11.3c0 1.1-.9 2-2 2h-.9c-.7 0-1.4-.4-1.8-1l-6.1-8.8v7.8h-3.2Z"
          fill="#FFFFFF"
        />
        <circle cx="27" cy="10" r="4" fill="#FF7A00" />
      </svg>
    </span>
  );
}

export function Logo({
  tone = "dark",
  compact = false,
  className,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-display text-[24px] leading-none font-extrabold tracking-[-0.035em]",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        Nukkad
        {!compact && (
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-action align-baseline" />
        )}
      </span>
    </span>
  );
}
