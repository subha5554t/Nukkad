"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

function RouteScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (previousPath.current === null) {
      previousPath.current = pathname;
      return;
    }
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (window.location.hash) return;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [lenis, pathname]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: !reduceMotion,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        anchors: { offset: -88 },
        autoRaf: true,
      }}
    >
      <RouteScrollReset />
      {children}
    </ReactLenis>
  );
}
