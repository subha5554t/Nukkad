import { expect, expectNoHorizontalOverflow, test } from "./fixtures";

const STOREFRONT_ROUTES = [
  "/",
  "/category/mobiles",
  "/category/laptops-tablets",
  "/category/fashion",
  "/category/footwear-watches",
  "/category/home-kitchen",
  "/category/beauty",
  "/category/grocery",
  "/category/sports",
];

const DEDICATED_ROUTES = [
  "/fashion",
  "/beauty",
  "/kitchen",
  "/grocery",
  "/deals",
  "/search?q=headphones",
  "/wishlist",
];

const SUPPORT_ROUTES = [
  "/info/help",
  "/info/privacy-policy",
  "/info/contact",
  "/product/wireless-noise-cancelling-headphones",
  "/product/mens-classic-cotton-shirt",
  "/checkout",
];

async function checkRoute(
  page: import("@playwright/test").Page,
  path: string,
  expectStatus?: number,
): Promise<void> {
  const response = await page.goto(path);
  if (expectStatus !== undefined) {
    expect(response?.status(), `status for ${path}`).toBe(expectStatus);
  }
  await expect(page.locator("h1").first(), `h1 on ${path}`).toBeVisible();
  await expect(page.getByRole("contentinfo"), `footer on ${path}`).toBeVisible();
  await expectNoHorizontalOverflow(page);
}

test.describe("Storefront routes render cleanly", () => {
  test("category and department pages", async ({ page }) => {
    for (const path of STOREFRONT_ROUTES) {
      await checkRoute(page, path);
    }
  });

  test("dedicated storefronts, deals, search and wishlist", async ({ page }) => {
    for (const path of DEDICATED_ROUTES) {
      await checkRoute(page, path);
    }
  });

  test("product details, info pages and empty checkout", async ({ page }) => {
    for (const path of SUPPORT_ROUTES) {
      await checkRoute(page, path, 200);
    }
  });
});

test.describe("Home page", () => {
  test("renders hero, departments, products and footer", async ({ page }) => {
    const isMobile = test.info().project.name.startsWith("mobile");
    await page.goto("/");
    await expect(page).toHaveTitle(/Nukkad/i);
    await expect(
      page.getByRole("heading", { level: 1, name: /Everything you need, from your nukkad/i }),
    ).toBeVisible();
    if (isMobile) {
      await expect(page.getByRole("button", { name: "Open search" })).toBeVisible();
    } else {
      await expect(page.getByRole("search")).toBeVisible();
    }
    await expect(page.getByRole("button", { name: /^Open cart, 0 items$/ })).toBeVisible();
    await expect(
      page.locator('article button[aria-label^="Add to Cart:"]').first(),
    ).toBeAttached();
    await expectNoHorizontalOverflow(page);
  });

  test("category navigation from the mega menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "All categories" }).click();
    const panel = page.locator("#mega-menu-panel");
    await expect(panel).toBeVisible();
    await panel.locator('a[href="/category/mobiles"]').first().click();
    await expect(page).toHaveURL(/\/category\/mobiles$/);
    await expect(page.locator("#mega-menu-panel")).toHaveCount(0);
    await expect(page.locator("h1").first()).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test("header search suggests products and submits to results", async ({ page }) => {
    const isMobile = test.info().project.name.startsWith("mobile");
    await page.goto("/");

    if (isMobile) {
      await page.getByRole("button", { name: "Open search" }).click();
    }

    const input = page.locator('input[type="search"]:visible');
    await expect(input).toBeVisible();
    await input.fill("headphones");

    const suggestion = page
      .getByRole("button", { name: /Wireless noise-cancelling headphones/ })
      .filter({ visible: true })
      .first();
    await expect(suggestion).toBeVisible();

    if (isMobile) {
      await suggestion.click();
      await expect(page).toHaveURL(/\/product\/wireless-noise-cancelling-headphones$/);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        "Wireless noise-cancelling headphones",
      );
    } else {
      await input.press("Enter");
      await expect(page).toHaveURL(/\/search\?q=headphones$/);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(/Search results for/i);
      await expect(
        page.locator('article button[aria-label^="Add to Cart:"]').first(),
      ).toBeVisible();
    }
    await expectNoHorizontalOverflow(page);
  });
});
