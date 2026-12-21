"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { useWebglAvailable } from "@/lib/webgl";
import type { Model3DType } from "@/types/commerce";

const ProductViewer3DScene = dynamic(
  () => import("@/components/three/ProductViewer3DScene"),
  {
    ssr: false,
    loading: () => <ViewerLoading />,
  },
);

function ViewerLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="flex flex-col items-center gap-3 text-muted">
        <div className="h-24 w-24 animate-pulse rounded-full bg-white/80" />
        <span className="text-caption">Preparing 3D preview…</span>
      </div>
    </div>
  );
}

export function ProductViewer3D({
  type,
  image,
  title,
  accentColor,
}: {
  type: Model3DType;
  image: string;
  title: string;
  accentColor?: string;
}) {
  const webglAvailable = useWebglAvailable();
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[16px] border border-line bg-gradient-to-br from-white via-[#F5F8FF] to-soft">
        <div
          className="pointer-events-none absolute inset-x-6 bottom-4 h-24 rounded-full bg-primary/12 blur-2xl"
          aria-hidden="true"
        />
        <div className="absolute inset-0">
          {webglAvailable === null && <ViewerLoading />}
          {webglAvailable === true && (
            <div
              className="h-full w-full"
              role="img"
              aria-label={`3D view of ${title}. Drag to rotate, scroll to zoom.`}
            >
              <ProductViewer3DScene
                type={type}
                accentColor={accentColor}
                autoRotate={autoRotate}
                resetSignal={resetSignal}
              />
            </div>
          )}
          {webglAvailable === false && (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center">
              <Image
                src={image}
                alt={`${title} product photo`}
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-contain p-8"
              />
              <span className="absolute inset-x-4 bottom-4 inline-flex items-center justify-center gap-2 rounded-full bg-white/92 px-3.5 py-2 text-caption text-muted shadow-[0_4px_14px_rgba(11,27,77,0.1)]">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                3D isn&apos;t supported in this browser — showing the product photo instead.
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-caption text-muted">
          Drag to rotate · Scroll to zoom · Pinch on touch
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((value) => !value)}
            aria-pressed={autoRotate}
            disabled={webglAvailable !== true}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-white px-3 text-caption font-semibold text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {autoRotate ? "Auto-rotate on" : "Auto-rotate off"}
          </button>
          <button
            type="button"
            onClick={() => {
              setResetSignal((value) => value + 1);
              setAutoRotate(true);
            }}
            disabled={webglAvailable !== true}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-white px-3 text-caption font-semibold text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset view
          </button>
        </div>
      </div>
    </div>
  );
}
