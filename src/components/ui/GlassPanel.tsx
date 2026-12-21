import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type GlassTone = "light" | "lightStrong" | "dark" | "darkSubtle";

const TONE_CLASS: Record<GlassTone, string> = {
  light: "glass-light",
  lightStrong: "glass-light-strong",
  dark: "glass-dark",
  darkSubtle: "glass-dark-bare",
};

interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  tone?: GlassTone;
  as?: ElementType;
  rounded?: "panel" | "card" | "pill" | "none";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const ROUNDED_CLASS: Record<NonNullable<GlassPanelProps["rounded"]>, string> = {
  panel: "rounded-[20px]",
  card: "rounded-[14px]",
  pill: "rounded-full",
  none: "",
};

/**
 * Single reusable frosted-glass surface. Only use on approved surfaces:
 * sticky header, hero floating chips/badges, product-image round buttons,
 * mega menu/search suggestions, mobile bottom nav, cart toast and newsletter form.
 */
export function GlassPanel({
  tone = "light",
  as = "div",
  rounded = "panel",
  className,
  children,
  ...rest
}: GlassPanelProps) {
  const Component = as as ElementType;
  return (
    <Component className={cn(TONE_CLASS[tone], ROUNDED_CLASS[rounded], className)} {...rest}>
      {children}
    </Component>
  );
}

export function glassToneClass(tone: GlassTone): string {
  return TONE_CLASS[tone];
}
