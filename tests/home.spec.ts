import { expect, test } from "@playwright/test";

test("home shows calendar and countdown", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /24 дня/i }),
  ).toBeVisible();
  await expect(page.getByText("Day 1")).toBeVisible();
  await expect(page.getByText("До Нового года")).toBeVisible();
});
