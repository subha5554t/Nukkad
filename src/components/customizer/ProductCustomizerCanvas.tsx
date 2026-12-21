"use client";

import type {
  Canvas as FabricCanvas,
  FabricObject,
  IText as FabricIText,
} from "fabric";
import {
  Eraser,
  Loader2,
  Redo2,
  Save,
  Sticker,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { CustomizerTemplate } from "@/types/commerce";

type FabricModule = typeof import("fabric");

const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 480;
const MAX_HISTORY = 30;

const TEMPLATE_LABELS: Record<CustomizerTemplate, string> = {
  apparel: "Apparel",
  mug: "Mug",
  package: "Packaging",
};

const TEMPLATE_ORDER: CustomizerTemplate[] = ["apparel", "mug", "package"];

const DEFAULT_TEXT_POS: Record<
  CustomizerTemplate,
  { left: number; top: number; fontSize: number }
> = {
  apparel: { left: 320, top: 236, fontSize: 38 },
  mug: { left: 320, top: 262, fontSize: 30 },
  package: { left: 320, top: 270, fontSize: 30 },
};

/** CSS-only print guide overlays; they never enter the exported image. */
const PRINT_GUIDES: Record<CustomizerTemplate, { left: string; top: string; width: string; height: string }> = {
  apparel: { left: "31%", top: "31.5%", width: "38%", height: "38%" },
  mug: { left: "35.2%", top: "39.5%", width: "29.6%", height: "29.5%" },
  package: { left: "34.8%", top: "39.2%", width: "30.4%", height: "34.4%" },
};

const TEXT_COLORS = [
  { label: "Ink", value: "#0B1220" },
  { label: "Navy", value: "#0B1B4D" },
  { label: "Blue", value: "#2457F5" },
  { label: "Orange", value: "#FF7A00" },
  { label: "Red", value: "#D92D20" },
  { label: "Green", value: "#12805C" },
] as const;

const FONT_OPTIONS = [
  { label: "Clean sans", value: "Arial" },
  { label: "Geometric", value: "Verdana" },
  { label: "Classic serif", value: "Georgia" },
  { label: "Typewriter", value: "Courier New" },
] as const;

const STICKERS = [
  { label: "Red heart", symbol: "❤️" },
  { label: "Gold star", symbol: "⭐" },
  { label: "Sparkles", symbol: "✨" },
  { label: "Flame", symbol: "🔥" },
  { label: "Gift box", symbol: "🎁" },
  { label: "Coffee cup", symbol: "☕" },
  { label: "Smiley face", symbol: "😊" },
  { label: "Leaf", symbol: "🌿" },
] as const;

export interface CustomizerApplyPayload {
  preview: string;
  note: string;
  text: string;
  template: CustomizerTemplate;
  elementCount: number;
}

interface TextSelectionInfo {
  text: string;
  fontSize: number;
  fill: string;
  fontFamily: string;
}

function getTextValue(object: FabricObject | null | undefined): string | null {
  if (!object) return null;
  const candidate = object as unknown as { text?: unknown };
  return typeof candidate.text === "string" ? candidate.text : null;
}

function lockBase<T extends FabricObject>(object: T): T {
  object.set({
    selectable: false,
    evented: false,
    hoverCursor: "default",
    hasControls: false,
    hasBorders: false,
  });
  return object;
}

function drawMockup(
  fabric: FabricModule,
  canvas: FabricCanvas,
  template: CustomizerTemplate,
): void {
  const base: FabricObject[] = [];

  if (template === "apparel") {
    base.push(
      new fabric.Ellipse({
        left: 320,
        top: 424,
        rx: 152,
        ry: 15,
        originX: "center",
        originY: "center",
        fill: "rgba(11, 27, 77, 0.10)",
      }),
      new fabric.Path(
        "M 240 80 L 286 62 Q 320 88 354 62 L 400 80 L 468 128 L 438 188 L 398 166 L 398 414 Q 320 428 242 414 L 242 166 L 202 188 L 172 128 Z",
        {
          fill: "#FFFFFF",
          stroke: "#D5DFF2",
          strokeWidth: 3,
          strokeLineJoin: "round",
        },
      ),
      new fabric.Path("M 284 66 Q 320 98 356 66", {
        fill: "",
        stroke: "#C7D3EA",
        strokeWidth: 7,
        strokeLineCap: "round",
      }),
      new fabric.Path("M 242 176 L 242 404", {
        fill: "",
        stroke: "#E8EEF9",
        strokeWidth: 2,
      }),
      new fabric.Path("M 398 176 L 398 404", {
        fill: "",
        stroke: "#E8EEF9",
        strokeWidth: 2,
      }),
      new fabric.Path("M 202 180 L 176 130", {
        fill: "",
        stroke: "#E3EAF7",
        strokeWidth: 2,
      }),
      new fabric.Path("M 438 180 L 464 130", {
        fill: "",
        stroke: "#E3EAF7",
        strokeWidth: 2,
      }),
    );
  } else if (template === "mug") {
    const handle =
      "M 426 216 C 488 208 492 342 428 342";
    base.push(
      new fabric.Ellipse({
        left: 320,
        top: 406,
        rx: 126,
        ry: 17,
        originX: "center",
        originY: "center",
        fill: "rgba(11, 27, 77, 0.10)",
      }),
      new fabric.Path(handle, {
        fill: "",
        stroke: "#C9D5EC",
        strokeWidth: 32,
        strokeLineCap: "round",
      }),
      new fabric.Path(handle, {
        fill: "",
        stroke: "#FFFFFF",
        strokeWidth: 24,
        strokeLineCap: "round",
      }),
      new fabric.Rect({
        left: 320,
        top: 274,
        width: 250,
        height: 226,
        rx: 36,
        ry: 36,
        originX: "center",
        originY: "center",
        fill: "#FFFFFF",
        stroke: "#D2DDF1",
        strokeWidth: 3,
      }),
      new fabric.Rect({
        left: 205,
        top: 196,
        width: 16,
        height: 150,
        rx: 8,
        ry: 8,
        fill: "#F1F5FE",
      }),
      new fabric.Rect({
        left: 320,
        top: 362,
        width: 224,
        height: 26,
        rx: 13,
        ry: 13,
        originX: "center",
        originY: "center",
        fill: "#EAF0FF",
      }),
      new fabric.Ellipse({
        left: 320,
        top: 164,
        rx: 125,
        ry: 26,
        originX: "center",
        originY: "center",
        fill: "#FBFCFE",
        stroke: "#D2DDF1",
        strokeWidth: 3,
      }),
      new fabric.Ellipse({
        left: 320,
        top: 164,
        rx: 104,
        ry: 18,
        originX: "center",
        originY: "center",
        fill: "#E9EFFA",
      }),
    );
  } else {
    base.push(
      new fabric.Ellipse({
        left: 320,
        top: 430,
        rx: 146,
        ry: 17,
        originX: "center",
        originY: "center",
        fill: "rgba(11, 27, 77, 0.10)",
      }),
      new fabric.Rect({
        left: 320,
        top: 78,
        width: 304,
        height: 30,
        rx: 8,
        ry: 8,
        originX: "center",
        originY: "center",
        fill: "#D5BFA1",
        stroke: "#C6AE8C",
        strokeWidth: 2,
      }),
      new fabric.Rect({
        left: 320,
        top: 262,
        width: 304,
        height: 328,
        rx: 28,
        ry: 28,
        originX: "center",
        originY: "center",
        fill: "#E8D5BD",
        stroke: "#CFB797",
        strokeWidth: 3,
      }),
      new fabric.Rect({
        left: 186,
        top: 266,
        width: 30,
        height: 280,
        rx: 15,
        ry: 15,
        originX: "center",
        originY: "center",
        fill: "#DCC5A8",
      }),
      new fabric.Rect({
        left: 454,
        top: 266,
        width: 30,
        height: 280,
        rx: 15,
        ry: 15,
        originX: "center",
        originY: "center",
        fill: "#DCC5A8",
      }),
      new fabric.Rect({
        left: 320,
        top: 272,
        width: 224,
        height: 188,
        rx: 18,
        ry: 18,
        originX: "center",
        originY: "center",
        fill: "#FFFDF8",
        stroke: "#DFCFB9",
        strokeWidth: 2,
      }),
      new fabric.Line([280, 84, 280, 104], {
        stroke: "#B9A080",
        strokeWidth: 2,
      }),
      new fabric.Line([320, 84, 320, 104], {
        stroke: "#B9A080",
        strokeWidth: 2,
      }),
      new fabric.Line([360, 84, 360, 104], {
        stroke: "#B9A080",
        strokeWidth: 2,
      }),
    );
  }

  base.forEach((object) => {
    canvas.add(lockBase(object));
  });
  canvas.requestRenderAll();
}

interface ProductCustomizerCanvasProps {
  template: CustomizerTemplate;
  productTitle: string;
  onTemplateChange: (template: CustomizerTemplate) => void;
  onCancel: () => void;
  onApply: (payload: CustomizerApplyPayload) => void;
}

function ProductCustomizerCanvasStudio({
  template,
  productTitle,
  onTemplateChange,
  onCancel,
  onApply,
}: ProductCustomizerCanvasProps) {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<FabricCanvas | null>(null);
  const fabricRef = useRef<FabricModule | null>(null);
  const userObjectsRef = useRef<FabricObject[]>([]);
  const historyRef = useRef<string[]>([JSON.stringify([])]);
  const restoringRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [canUndo, setCanUndo] = useState(false);
  const [elementCount, setElementCount] = useState(0);
  const [selection, setSelection] = useState<TextSelectionInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [draftText, setDraftText] = useState("Your text");
  const [fontSize, setFontSize] = useState(DEFAULT_TEXT_POS[template].fontSize);
  const [textColor, setTextColor] = useState<string>(TEXT_COLORS[0].value);
  const [fontFamily, setFontFamily] = useState<string>(FONT_OPTIONS[0].value);

  const pushHistory = useCallback(() => {
    const snapshot = JSON.stringify(userObjectsRef.current.map((object) => object.toObject()));
    const stack = historyRef.current;
    if (stack[stack.length - 1] === snapshot) return;
    stack.push(snapshot);
    if (stack.length > MAX_HISTORY) stack.shift();
    setCanUndo(stack.length > 1);
  }, []);

  const syncSelection = useCallback(() => {
    const canvas = canvasRef.current;
    const active = canvas?.getActiveObject() ?? null;
    if (!active || !userObjectsRef.current.includes(active)) {
      setSelection(null);
      return;
    }
    const text = getTextValue(active);
    if (text === null) {
      setSelection(null);
      return;
    }
    const textObject = active as FabricIText;
    setSelection({
      text,
      fontSize: typeof textObject.fontSize === "number" ? textObject.fontSize : 36,
      fill: typeof textObject.fill === "string" ? textObject.fill : TEXT_COLORS[0].value,
      fontFamily: typeof textObject.fontFamily === "string" ? textObject.fontFamily : FONT_OPTIONS[0].value,
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let canvas: FabricCanvas | null = null;

    (async () => {
      try {
        const fabric = await import("fabric");
        if (cancelled || !canvasElRef.current) return;
        fabricRef.current = fabric;
        canvas = new fabric.Canvas(canvasElRef.current, {
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          backgroundColor: "#EEF2FB",
          preserveObjectStacking: true,
          enableRetinaScaling: false,
          selection: true,
          uniformScaling: false,
        });
        canvasRef.current = canvas;
        drawMockup(fabric, canvas, template);

        canvas.on("selection:created", syncSelection);
        canvas.on("selection:updated", syncSelection);
        canvas.on("selection:cleared", syncSelection);
        canvas.on("object:modified", () => {
          syncSelection();
          pushHistory();
        });
        canvas.on("text:changed", () => {
          syncSelection();
          pushHistory();
        });

        if (!cancelled) setReady(true);
      } catch {
        if (!cancelled) {
          setLoadError("The design studio couldn't start. Please close and try again.");
        }
      }
    })();

    return () => {
      cancelled = true;
      try {
        canvas?.dispose();
      } catch {
        // Canvas may already be disposed during fast navigation.
      }
      canvasRef.current = null;
      fabricRef.current = null;
      userObjectsRef.current = [];
    };
  }, [template, pushHistory, syncSelection]);

  function addText() {
    const canvas = canvasRef.current;
    const fabric = fabricRef.current;
    if (!canvas || !fabric) return;
    const position = DEFAULT_TEXT_POS[template];
    const offset = (userObjectsRef.current.length % 4) * 16 - 24;
    const object = new fabric.IText(draftText.trim() || "Your text", {
      left: position.left,
      top: position.top + offset,
      originX: "center",
      originY: "center",
      fontSize,
      fill: textColor,
      fontFamily,
      fontWeight: "700",
    });
    canvas.add(object);
    userObjectsRef.current.push(object);
    canvas.setActiveObject(object);
    canvas.requestRenderAll();
    setElementCount(userObjectsRef.current.length);
    setError(null);
    syncSelection();
    pushHistory();
  }

  function addSticker(symbol: string) {
    const canvas = canvasRef.current;
    const fabric = fabricRef.current;
    if (!canvas || !fabric) return;
    const position = DEFAULT_TEXT_POS[template];
    const index = userObjectsRef.current.length;
    const column = (index % 3) - 1;
    const row = Math.floor(index / 3) % 2;
    const object = new fabric.IText(symbol, {
      left: position.left + column * 54,
      top: position.top + row * 46 - 18,
      originX: "center",
      originY: "center",
      fontSize: 54,
      fill: "#0B1220",
      fontFamily: "Arial",
      fontWeight: "400",
    });
    canvas.add(object);
    userObjectsRef.current.push(object);
    canvas.setActiveObject(object);
    canvas.requestRenderAll();
    setElementCount(userObjectsRef.current.length);
    setError(null);
    syncSelection();
    pushHistory();
  }

  function getActiveTextTarget(): {
    canvas: FabricCanvas;
    object: FabricIText;
  } | null {
    const canvas = canvasRef.current;
    const active = canvas?.getActiveObject() ?? null;
    if (!canvas || !active || !userObjectsRef.current.includes(active)) return null;
    if (getTextValue(active) === null) return null;
    return { canvas, object: active as FabricIText };
  }

  function handleDraftTextChange(value: string) {
    setDraftText(value);
    const target = getActiveTextTarget();
    if (!target) return;
    target.object.set({ text: value });
    target.object.setCoords();
    target.canvas.requestRenderAll();
    syncSelection();
    pushHistory();
  }

  function handleFontSizeChange(value: number) {
    const safe = Math.max(18, Math.min(84, Math.round(value)));
    setFontSize(safe);
    const target = getActiveTextTarget();
    if (!target) return;
    target.object.set({ fontSize: safe });
    target.object.setCoords();
    target.canvas.requestRenderAll();
    syncSelection();
    pushHistory();
  }

  function handleColorChange(value: string) {
    setTextColor(value);
    const target = getActiveTextTarget();
    if (!target) return;
    target.object.set({ fill: value });
    target.canvas.requestRenderAll();
    syncSelection();
    pushHistory();
  }

  function handleFontFamilyChange(value: string) {
    setFontFamily(value);
    const target = getActiveTextTarget();
    if (!target) return;
    target.object.set({ fontFamily: value });
    target.object.setCoords();
    target.canvas.requestRenderAll();
    syncSelection();
    pushHistory();
  }

  function deleteSelected() {
    const canvas = canvasRef.current;
    const active = canvas?.getActiveObject() ?? null;
    if (!canvas || !active || !userObjectsRef.current.includes(active)) return;
    canvas.remove(active);
    userObjectsRef.current = userObjectsRef.current.filter((object) => object !== active);
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    setSelection(null);
    setElementCount(userObjectsRef.current.length);
    pushHistory();
  }

  function clearDesign() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (userObjectsRef.current.length === 0) return;
    canvas.discardActiveObject();
    canvas.remove(...userObjectsRef.current);
    userObjectsRef.current = [];
    canvas.requestRenderAll();
    setSelection(null);
    setElementCount(0);
    setError(null);
    pushHistory();
  }

  async function restoreSnapshot(snapshot: string) {
    const canvas = canvasRef.current;
    const fabric = fabricRef.current;
    if (!canvas || !fabric || restoringRef.current) return;
    restoringRef.current = true;
    try {
      canvas.discardActiveObject();
      if (userObjectsRef.current.length > 0) {
        canvas.remove(...userObjectsRef.current);
      }
      userObjectsRef.current = [];
      const parsed: unknown = JSON.parse(snapshot);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const objects = await fabric.util.enlivenObjects<FabricObject>(parsed);
        objects.forEach((object) => {
          canvas.add(object);
          userObjectsRef.current.push(object);
        });
      }
      canvas.requestRenderAll();
      setSelection(null);
      setElementCount(userObjectsRef.current.length);
      setError(null);
    } catch {
      setError("Couldn't restore that step. Try clearing and adding your design again.");
    } finally {
      restoringRef.current = false;
    }
  }

  async function handleUndo() {
    if (restoringRef.current) return;
    const stack = historyRef.current;
    if (stack.length <= 1) return;
    stack.pop();
    const target = stack[stack.length - 1];
    setCanUndo(stack.length > 1);
    await restoreSnapshot(target);
  }

  function handleApply() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const texts = userObjectsRef.current
      .map((object) => (getTextValue(object) ?? "").trim())
      .filter((text) => text.length > 0);
    if (texts.length === 0) {
      setError("Add at least one text or sticker before saving your design.");
      return;
    }
    const active = canvas.getActiveObject() as FabricIText | undefined;
    if (active && typeof active.exitEditing === "function" && active.isEditing) {
      active.exitEditing();
    }
    canvas.discardActiveObject();
    canvas.requestRenderAll();

    let preview = "";
    try {
      preview = canvas.toDataURL({ format: "jpeg", quality: 0.84, multiplier: 1 });
    } catch {
      setError("Couldn't export the design preview. Please try again.");
      return;
    }
    if (!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(preview)) {
      setError("Couldn't export the design preview. Please try again.");
      return;
    }

    const primaryText = texts[0].slice(0, 40);
    const count = userObjectsRef.current.length;
    const note = primaryText
      ? `Custom ${TEMPLATE_LABELS[template]} · “${primaryText.slice(0, 24)}”`
      : `Custom ${TEMPLATE_LABELS[template]} · ${count} element${count === 1 ? "" : "s"}`;

    setError(null);
    onApply({
      preview,
      note: note.slice(0, 80),
      text: primaryText,
      template,
      elementCount: count,
    });
  }

  const activeFontSize = selection ? selection.fontSize : fontSize;
  const activeColor = selection ? selection.fill : textColor;
  const activeFont = selection ? selection.fontFamily : fontFamily;
  const guide = PRINT_GUIDES[template];
  const tabsId = "customizer-template-label";

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 overflow-y-auto p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:overflow-hidden">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Choose a product mockup"
            className="inline-flex rounded-full bg-soft p-1"
          >
            {TEMPLATE_ORDER.map((item) => {
              const active = item === template;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    if (!active) onTemplateChange(item);
                  }}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-label-sm transition-colors sm:px-4",
                    active
                      ? "bg-navy text-white shadow-[0_2px_8px_rgba(11,27,77,0.2)]"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {TEMPLATE_LABELS[item]}
                </button>
              );
            })}
          </div>
          <p className="text-caption text-muted" id={tabsId}>
            Mockup: {productTitle}
          </p>
        </div>

        <div className="customizer-stage relative aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-line bg-[#EEF2FB]">
          <canvas ref={canvasElRef} aria-label="Design canvas for customising your product" />

          {ready && (
            <div
              className="pointer-events-none absolute z-10 rounded-[10px] border-2 border-dashed border-primary/45"
              style={guide}
              aria-hidden="true"
            >
              <span className="absolute -top-6 left-0 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase shadow-[0_2px_8px_rgba(11,27,77,0.08)]">
                Print guide
              </span>
            </div>
          )}

          {!ready && !loadError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-[#EEF2FB] text-muted">
              <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
              <p className="text-label-sm">Preparing the design studio…</p>
            </div>
          )}

          {loadError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#EEF2FB] px-6 text-center">
              <p className="text-body-sm text-ink">{loadError}</p>
              <button
                type="button"
                onClick={onCancel}
                className="inline-flex h-10 items-center rounded-full border border-line bg-white px-5 text-label-sm text-ink hover:border-primary hover:text-primary"
              >
                Close
              </button>
            </div>
          )}
        </div>

        <p className="text-caption text-muted">
          Drag elements to move them, then pull the corners to scale. The dashed print guide is for
          placement only and never appears in the saved preview.
        </p>
      </div>

      <div className="flex min-h-0 flex-col gap-4 lg:overflow-y-auto lg:pr-1">
        <section className="rounded-[16px] border border-line bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-title-lg text-ink">
              <Type className="h-4 w-4 text-primary" aria-hidden="true" />
              Text
            </h3>
            <button
              type="button"
              onClick={addText}
              disabled={!ready}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-label-sm font-bold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              Add text
            </button>
          </div>

          <label htmlFor="customizer-text-input" className="mt-3 block text-caption font-semibold text-muted">
            {selection ? "Edit selected text" : "New text"}
          </label>
          <input
            id="customizer-text-input"
            type="text"
            value={selection ? selection.text : draftText}
            onChange={(event) => handleDraftTextChange(event.target.value)}
            maxLength={40}
            disabled={!ready}
            placeholder="Type your message"
            className="field mt-1.5 disabled:opacity-55"
          />

          <div className="mt-3">
            <div className="flex items-center justify-between text-caption">
              <label htmlFor="customizer-font-size" className="font-semibold text-muted">
                Font size
              </label>
              <span className="font-semibold text-ink tabular-nums">{activeFontSize}px</span>
            </div>
            <input
              id="customizer-font-size"
              type="range"
              min={18}
              max={84}
              step={2}
              value={activeFontSize}
              onChange={(event) => handleFontSizeChange(Number(event.target.value))}
              disabled={!ready}
              className="mt-2 w-full accent-[#2457F5] disabled:opacity-45"
            />
          </div>

          <div className="mt-3">
            <span className="block text-caption font-semibold text-muted">Text colour</span>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Text colour">
              {TEXT_COLORS.map((color) => {
                const active = activeColor === color.value;
                return (
                  <button
                    key={color.value}
                    type="button"
                    aria-label={`Text colour: ${color.label}`}
                    aria-pressed={active}
                    onClick={() => handleColorChange(color.value)}
                    disabled={!ready}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45",
                      active ? "border-primary ring-2 ring-primary/25" : "border-white shadow-[0_0_0_1px_#E3E8F2]",
                    )}
                    style={{ backgroundColor: color.value }}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-3">
            <label htmlFor="customizer-font" className="block text-caption font-semibold text-muted">
              Font style
            </label>
            <select
              id="customizer-font"
              value={activeFont}
              onChange={(event) => handleFontFamilyChange(event.target.value)}
              disabled={!ready}
              className="field mt-1.5 h-10 cursor-pointer py-0 disabled:opacity-55"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.label}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="rounded-[16px] border border-line bg-white p-4">
          <h3 className="inline-flex items-center gap-2 text-title-lg text-ink">
            <Sticker className="h-4 w-4 text-primary" aria-hidden="true" />
            Stickers
          </h3>
          <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Add a sticker">
            {STICKERS.map((sticker) => (
              <button
                key={sticker.label}
                type="button"
                aria-label={`Add sticker: ${sticker.label}`}
                title={sticker.label}
                onClick={() => addSticker(sticker.symbol)}
                disabled={!ready}
                className="flex h-11 items-center justify-center rounded-[10px] border border-line bg-page-bg text-[22px] leading-none transition-colors hover:border-primary hover:bg-soft disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span aria-hidden="true">{sticker.symbol}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-[16px] border border-line bg-page-bg p-4">
          <div className="flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 text-title-lg text-ink">
              <Redo2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Design actions
            </h3>
            <span className="text-caption text-muted tabular-nums">
              {elementCount} {elementCount === 1 ? "element" : "elements"}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!ready || !canUndo}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-label-sm text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Undo2 className="h-4 w-4" aria-hidden="true" />
              Undo
            </button>
            <button
              type="button"
              onClick={deleteSelected}
              disabled={!ready || !selection}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-label-sm text-ink transition-colors hover:border-sale hover:text-sale disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete selected
            </button>
            <button
              type="button"
              onClick={clearDesign}
              disabled={!ready || elementCount === 0}
              className="col-span-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-3 text-label-sm text-ink transition-colors hover:border-sale hover:text-sale disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Eraser className="h-4 w-4" aria-hidden="true" />
              Clear canvas
            </button>
          </div>
        </section>

        <div className="mt-auto space-y-2.5 pt-1">
          <p className="min-h-4 text-caption font-semibold text-sale" role="alert" aria-live="assertive">
            {error ?? ""}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-line bg-white px-4 text-label-lg text-ink transition-colors hover:bg-soft"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              disabled={!ready}
              className="inline-flex h-11 flex-[1.5] items-center justify-center gap-2 rounded-full bg-primary px-4 text-label-lg font-bold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              Save custom design
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Remounting per template gives each mockup a clean Fabric canvas, design
 * history and style controls without resetting state inside an effect.
 */
export function ProductCustomizerCanvas(props: ProductCustomizerCanvasProps) {
  return <ProductCustomizerCanvasStudio key={props.template} {...props} />;
}
