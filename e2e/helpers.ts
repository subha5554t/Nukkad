import type { Locator, Page } from "@playwright/test";
import { expect } from "./fixtures";

interface ToastWindow extends Window {
  __toastSeen?: boolean;
  __toastObserver?: MutationObserver;
}

/**
 * The cart toast auto-dismisses after a few seconds. A mutation observer records
 * that it appeared so slow CI machines can never miss the transient element.
 */
export async function watchForAddedToast(page: Page): Promise<void> {
  await page.evaluate(() => {
    const w = window as unknown as ToastWindow;
    w.__toastObserver?.disconnect();
    w.__toastSeen = false;
    const check = () => {
      const appeared = Array.from(document.querySelectorAll("p")).some(
        (element) => element.textContent?.trim() === "Added to bag",
      );
      if (appeared) w.__toastSeen = true;
    };
    check();
    w.__toastObserver = new MutationObserver(check);
    w.__toastObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  });
}

export async function expectAddedToast(page: Page): Promise<void> {
  await expect
    .poll(() => page.evaluate(() => Boolean((window as unknown as ToastWindow).__toastSeen)), {
      message: "Expected the 'Added to bag' toast to appear",
    })
    .toBe(true);
}

/** Open the slide-over bag from the persistent header cart button. */
export async function openBag(page: Page): Promise<Locator> {
  await page.getByRole("button", { name: /^Open cart, \d+ items?$/ }).click();
  const drawer = page.getByRole("dialog", { name: /Your bag/ });
  await expect(drawer).toBeVisible();
  return drawer;
}
