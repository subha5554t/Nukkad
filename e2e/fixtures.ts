import { test as base, expect, type Page } from "@playwright/test";

/**
 * Fails any test that logs a console error, page error, or React hydration /
 * nesting warning. Runtime cleanliness is part of the acceptance criteria.
 */
export const test = base.extend<{ runtimeErrors: string[] }>({
  runtimeErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        const text = message.text();
        if (message.type() === "error") {
          errors.push(`console.error: ${text}`);
        } else if (
          message.type() === "warning" &&
          /hydrat|did not match|validateDOMNesting|cannot appear as a descendant|in HTML, .* cannot be a child/i.test(
            text,
          )
        ) {
          errors.push(`console.warn: ${text}`);
        }
      });
      page.on("pageerror", (error) => {
        errors.push(`pageerror: ${error.message}`);
      });
      await use(errors);
      expect(errors, "Expected no console errors, page errors or hydration warnings").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

interface OverflowMetrics {
  viewport: number;
  docScroll: number;
  bodyScroll: number;
  offenders: string[];
}

async function measureOverflow(page: Page): Promise<OverflowMetrics> {
  return page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const offenders: string[] = [];

    for (const element of Array.from(document.querySelectorAll<HTMLElement>("body *"))) {
      const style = getComputedStyle(element);
      if (style.display === "none" || style.visibility === "hidden") continue;

      let clippedByAncestor = false;
      let ancestor: HTMLElement | null = element.parentElement;
      while (ancestor) {
        const ancestorStyle = getComputedStyle(ancestor);
        if (
          ancestorStyle.position === "fixed" ||
          ["hidden", "clip", "auto", "scroll"].includes(ancestorStyle.overflowX)
        ) {
          clippedByAncestor = true;
          break;
        }
        ancestor = ancestor.parentElement;
      }
      if (clippedByAncestor) continue;

      // Fixed elements (drawers, toasts, nav) don't extend document scrollWidth.
      if (style.position === "fixed") continue;

      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.right > viewport + 1 || rect.left < -1) {
        offenders.push(
          `${element.tagName.toLowerCase()}.${String(element.className).slice(0, 60)} [${Math.round(rect.left)}..${Math.round(rect.right)}]`,
        );
        if (offenders.length >= 8) break;
      }
    }

    return {
      viewport,
      docScroll: document.documentElement.scrollWidth,
      bodyScroll: document.body.scrollWidth,
      offenders,
    };
  });
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  await expect
    .poll(
      async () => {
        const metrics = await measureOverflow(page);
        if (
          metrics.docScroll <= metrics.viewport + 1 &&
          metrics.bodyScroll <= metrics.viewport + 1
        ) {
          return "ok";
        }
        return JSON.stringify(metrics);
      },
      { timeout: 5_000, message: "Page should not overflow horizontally" },
    )
    .toBe("ok");
}
