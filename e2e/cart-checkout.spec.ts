import type { Page } from "@playwright/test";
import { expect, expectNoHorizontalOverflow, test } from "./fixtures";
import { expectAddedToast, openBag, watchForAddedToast } from "./helpers";

async function addFirstProduct(page: Page): Promise<string> {
  const addButton = page.locator('article button[aria-label^="Add to Cart:"]').first();
  await addButton.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const label = await addButton.getAttribute("aria-label");
  const title = label?.replace("Add to Cart: ", "").trim() ?? "";
  expect(title.length).toBeGreaterThan(0);
  await watchForAddedToast(page);
  await addButton.click();
  await expectAddedToast(page);
  await expect(page.getByRole("button", { name: /^Open cart, 1 item$/ })).toBeVisible();
  return title;
}

async function startCheckoutWithFirstProduct(page: Page): Promise<string> {
  await page.goto("/");
  const title = await addFirstProduct(page);
  const drawer = await openBag(page);
  await drawer.getByRole("link", { name: /Move to checkout/ }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByRole("heading", { name: /Your bag/i })).toBeVisible();
  return title;
}

function futureExpiry(): string {
  const year = String((new Date().getFullYear() + 2) % 100).padStart(2, "0");
  return `12/${year}`;
}

test.describe("Bag and checkout", () => {
  test("bag drawer updates quantities, removes items and completes a card order", async ({
    page,
  }) => {
    await page.goto("/");
    const title = await addFirstProduct(page);
    const drawer = await openBag(page);
    await expect(drawer.getByRole("link", { name: title, exact: true }).first()).toBeVisible();
    await expect(
      drawer.getByRole("progressbar", { name: "Free delivery progress" }),
    ).toBeVisible();

    // Increase quantity and confirm both the drawer and header badge update.
    await drawer.getByRole("button", { name: `Increase quantity of ${title}` }).click();
    await expect(page.getByRole("button", { name: /^Open cart, 2 items$/ })).toBeAttached();
    await expect(drawer.getByRole("heading", { name: /Your bag/ })).toContainText("(2)");

    // Remove the only line and confirm the empty state.
    await drawer.getByRole("button", { name: `Remove ${title} from bag` }).click();
    await expect(drawer.getByText("Your bag is feeling light")).toBeVisible();
    await expect(page.getByRole("button", { name: /^Open cart, 0 items$/ })).toBeAttached();
    await expect(drawer.getByRole("link", { name: "Start shopping" })).toBeVisible();

    // Close the drawer and verify it is removed from the DOM.
    await drawer.getByRole("button", { name: "Close bag" }).click();
    await expect(page.getByRole("dialog", { name: /Your bag/ })).toHaveCount(0);

    // Add again, move to checkout and complete the 3-step flow with a card.
    await addFirstProduct(page);
    const reopenedDrawer = await openBag(page);
    await reopenedDrawer.getByRole("link", { name: /Move to checkout/ }).click();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole("heading", { name: /Your bag/i })).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.getByRole("button", { name: /Proceed to address/ }).click();
    await expect(page.getByRole("heading", { name: "Delivery address" })).toBeVisible();
    await expect(page.getByRole("radio", { name: /14B Park Street/ })).toBeChecked();
    await expectNoHorizontalOverflow(page);

    await page.getByRole("button", { name: /Continue to payment/ }).click();
    await expect(page.getByRole("heading", { name: "Payment method" })).toBeVisible();
    await expect(page.getByRole("radio", { name: /^UPI/ })).toBeChecked();

    // Empty UPI submission blocks checkout and focuses the invalid field.
    await page.getByRole("button", { name: /^Place order/ }).click();
    const upiInput = page.locator("#checkout-upi");
    await expect(upiInput).toBeFocused();
    await expect(upiInput).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#checkout-upi-error")).toBeVisible();
    await expect(page).toHaveURL(/\/checkout$/);

    // Switch to card and complete with demo details.
    await page.getByRole("radio", { name: /Credit \/ Debit card/ }).check();
    await expect(page.locator("#checkout-card-number")).toBeVisible();
    await page.locator("#checkout-card-number").fill("4111 1111 1111 1111");
    await expect(page.locator("#checkout-card-number")).toHaveValue("4111 1111 1111 1111");
    await page.locator("#checkout-card-name").fill("Aarav Sharma");
    await page.locator("#checkout-card-expiry").fill(futureExpiry());
    await page.locator("#checkout-card-cvv").fill("123");
    await expectNoHorizontalOverflow(page);

    await page.getByRole("button", { name: /^Place order/ }).click();
    await expect(page.getByRole("heading", { name: /Thank you, Aarav! Your order is placed/i })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText(/#NKD-[A-Z0-9]{9}/).first()).toBeVisible();
    await expect(page.getByText("Card ending 1111").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /^Open cart, 0 items$/ })).toBeAttached();
    await expect(page.locator("body")).not.toContainText("4111 1111 1111 1111");
    await expectNoHorizontalOverflow(page);
  });

  test("adds a new address and places a Cash on Delivery order", async ({ page }) => {
    await startCheckoutWithFirstProduct(page);
    await page.getByRole("button", { name: /Proceed to address/ }).click();
    await expect(page.getByRole("heading", { name: "Delivery address" })).toBeVisible();

    await page.getByRole("button", { name: /Add new address/ }).click();
    const form = page.locator("#new-address-form");
    await expect(form).toBeVisible();

    // Empty submission is blocked and focuses the first invalid field.
    await form.getByRole("button", { name: /Save and deliver here/ }).click();
    await expect(page.locator("#address-name")).toBeFocused();
    await expect(form.getByRole("alert").first()).toBeVisible();

    await page.locator("#address-name").fill("Meera Iyer");
    await page.locator("#address-phone").fill("9820012345");
    await page.locator("#address-line1").fill("221 Linking Road, Flat 4B");
    await page.locator("#address-line2").fill("Bandra West");
    await page.locator("#address-city").fill("Mumbai");
    await page.locator("#address-state").fill("Maharashtra");
    await page.locator("#address-pincode").fill("400050");
    await form.getByRole("button", { name: "Work", exact: true }).click();
    await form.getByRole("button", { name: /Save and deliver here/ }).click();

    await expect(form).toHaveCount(0);
    const newAddressRadio = page.getByRole("radio", { name: /Meera Iyer/ });
    await expect(newAddressRadio).toBeChecked();
    await expect(page.getByRole("complementary", { name: "Order summary" })).toContainText(
      "221 Linking Road, Flat 4B, Mumbai, Maharashtra",
    );

    await page.getByRole("button", { name: /Continue to payment/ }).click();
    await expect(page.getByRole("heading", { name: "Payment method" })).toBeVisible();
    await page.getByRole("radio", { name: /Cash on Delivery/ }).check();
    await expect(page.getByRole("heading", { name: "Cash on Delivery" })).toBeVisible();
    await page.getByRole("button", { name: /^Place order/ }).click();

    await expect(page.getByRole("heading", { name: /Thank you, Meera! Your order is placed/i })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText("Cash on Delivery").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /^Open cart, 0 items$/ })).toBeAttached();
    await expectNoHorizontalOverflow(page);
  });
});
