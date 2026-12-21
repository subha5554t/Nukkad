import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  align = "left",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        {eyebrow && (
          <p className="mb-2 text-label-sm tracking-[0.14em] text-primary uppercase">{eyebrow}</p>
        )}
        <h2 id={id} className="text-headline-lg text-ink text-balance">
          {title}
        </h2>
        {description && <p className="mt-2 text-body-sm text-muted text-pretty">{description}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex w-fit shrink-0 items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-hover"
        >
          {linkLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
