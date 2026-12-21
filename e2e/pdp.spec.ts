import { expect, expectNoHorizontalOverflow, test } from "./fixtures";
import { expectAddedToast, openBag, watchForAddedToast } from "./helpers";

const HEADPHONES_PATH = "/product/wireless-noise-cancelling-headphones";
const SHIRT_PATH = "/product/mens-classic-cotton-shirt";

test.describe("Product detail page", () => {
  test("gallery, 3D viewer and wishlist work together", async ({ page }) => {
    await page.goto(HEADPHONES_PATH);
    await expect(
      page.getByRole("heading", { level: 1, name: "Wireless noise-cancelling headphones" }),
    ).toBeVisible();
    await expect(page.getByText("₹4,999").first()).toBeVisible();

    // Gallery navigation.
    const thumbnails = page.getByRole("group", { name: /photo thumbnails/i });
    await expect(thumbnails).toBeVisible();
    const thumbButtons = thumbnails.getByRole("button");
    const galleryCount = await thumbButtons.count();
    expect(galleryCount).toBeGreaterThan(1);
    await thumbButtons.nth(1).click();
    await expect(thumbButtons.nth(1)).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("button", { name: "Previous image" })).toBeVisible();
    await page.getByRole("button", { name: "Next image" }).click();

    // 3D viewer mounts via WebGL or falls back to the product photo.
    await page.getByRole("button", { name: "3D View" }).click();
    const viewer = page
      .getByRole("img", { name: /3D view of Wireless noise-cancelling headphones/ })
      .or(page.getByText(/3D isn't supported in this browser/));
    await expect(viewer.first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Photos" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );

    // Auto-rotate controls only apply when WebGL is available.
    const autoRotate = page.getByRole("button", { name: "Auto-rotate on" });
    if (await autoRotate.isEnabled()) {
      await autoRotate.click();
      await expect(page.getByRole("button", { name: "Auto-rotate off" })).toBeVisible();
      await page.getByRole("button", { name: "Reset view" }).click();
      await expect(page.getByRole("button", { name: "Auto-rotate on" })).toBeVisible();
    }
    await expectNoHorizontalOverflow(page);

    // Back to photos and toggle wishlist.
    await page.getByRole("button", { name: "Photos" }).click();
    await expect(page.getByRole("button", { name: "Next image" })).toBeVisible();

    const wishlistButton = page.getByRole("button", {
      name: "Add Wireless noise-cancelling headphones to wishlist",
    });
    await wishlistButton.click();
    await expect(
      page.getByRole("button", {
        name: "Remove Wireless noise-cancelling headphones from wishlist",
      }),
    ).toHaveAttribute("aria-pressed", "true");
    const isMobile = test.info().project.name.startsWith("mobile");
    if (isMobile) {
      await expect(page.getByRole("link", { name: "Wishlist", exact: true })).toBeVisible();
    } else {
      await expect(page.getByRole("link", { name: /^Wishlist, 1 saved item/ })).toBeAttached();
    }

    // Wishlist survives navigation to the wishlist page.
    await page.goto("/wishlist");
    await expect(page.getByRole("heading", { name: "My wishlist" })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 3, name: "Wireless noise-cancelling headphones" }),
    ).toBeVisible();
    const removeButton = page.getByRole("button", {
      name: "Remove Wireless noise-cancelling headphones from wishlist",
    });
    await expect(removeButton).toHaveAttribute("aria-pressed", "true");
    await removeButton.click();
    await expect(removeButton).toHaveCount(0);
    await expectNoHorizontalOverflow(page);
  });

  test("Fabric customizer saves a preview that travels with the bag item", async ({ page }) => {
    await page.goto(SHIRT_PATH);
    await expect(
      page.getByRole("heading", { level: 1, name: "Men's classic cotton shirt" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Customize", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Customize your design" });
    await expect(dialog).toBeVisible();

    const saveButton = dialog.getByRole("button", { name: "Save custom design" });
    await expect(saveButton).toBeEnabled({ timeout: 20_000 });

    // Switch mockups; each switch remounts and re-initialises the Fabric canvas.
    await dialog.getByRole("tab", { name: "Mug" }).click();
    await expect(dialog.getByRole("tab", { name: "Mug" })).toHaveAttribute("aria-selected", "true");
    await expect(saveButton).toBeEnabled({ timeout: 20_000 });
    await dialog.getByRole("tab", { name: "Apparel" }).click();
    await expect(dialog.getByRole("tab", { name: "Apparel" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(saveButton).toBeEnabled({ timeout: 20_000 });
    await expectNoHorizontalOverflow(page);

    // Add text + sticker, undo once, then add the sticker again.
    const textInput = dialog.locator("#customizer-text-input");
    await textInput.fill("Aarav");
    await dialog.getByRole("button", { name: "Add text", exact: true }).click();
    await dialog.getByRole("button", { name: "Add sticker: Gold star" }).click();
    await expect(dialog.getByText("2 elements")).toBeVisible();

    const undoButton = dialog.getByRole("button", { name: "Undo", exact: true });
    await undoButton.click();
    await expect(dialog.getByText("1 element", { exact: true })).toBeVisible();
    await undoButton.click();
    await expect(dialog.getByText("0 elements", { exact: true })).toBeVisible();

    await dialog.getByRole("button", { name: "Add text", exact: true }).click();
    await dialog.getByRole("button", { name: "Add sticker: Red heart" }).click();
    await expect(dialog.getByText("2 elements")).toBeVisible();
    await saveButton.click();
    await expect(dialog).toHaveCount(0);

    // Preview card with data URL appears on the PDP.
    await expect(page.getByText("Custom design attached")).toBeVisible();
    const preview = page.locator('img[alt="Your custom design preview"]');
    await expect(preview).toBeVisible();
    const previewSrc = await preview.getAttribute("src");
    expect(previewSrc).toMatch(/^data:image\/jpeg;base64,/);

    // Add to bag and verify the preview + note persist in the drawer.
    await watchForAddedToast(page);
    await page.getByRole("button", { name: "Add to Cart", exact: true }).click();
    await expectAddedToast(page);

    const drawer = await openBag(page);
    await expect(drawer.getByText(/Custom: Custom Apparel/)).toBeVisible();
    await expect(drawer.getByText(/“Aarav”/)).toBeVisible();
    const drawerImage = drawer.locator('img[src^="data:image/jpeg;base64,"]');
    await expect(drawerImage).toBeVisible();
    await expect(page.getByRole("button", { name: /^Open cart, 1 item$/ })).toBeAttached();
    await expectNoHorizontalOverflow(page);

    // Cart contents persist in localStorage under the versioned key.
    const stored = await page.evaluate(() => window.localStorage.getItem("nukkad-cart-v1"));
    expect(stored).toBeTruthy();
    const parsed = JSON.parse(stored ?? "[]") as Array<{
      customization?: { template?: string; text?: string; preview?: string };
    }>;
    expect(parsed[0]?.customization?.template).toBe("apparel");
    expect(parsed[0]?.customization?.text).toBe("Aarav");
    expect(parsed[0]?.customization?.preview).toMatch(/^data:image\/jpeg;base64,/);
  });
});
