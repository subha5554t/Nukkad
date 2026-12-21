import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow } from "./fixtures";

test("unknown routes render the branded 404 page", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: /This corner of the nukkad is empty/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to home/i })).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expectNoHorizontalOverflow(page);

  await page.getByRole("link", { name: /Back to home/i }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Everything you need, from your nukkad/i }),
  ).toBeVisible();
  expect(pageErrors).toEqual([]);
});
