import { expect, test } from "@playwright/test";

test("open day from calendar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Открыть день 1" }).click();
  await expect(
    page.getByRole("heading", { name: "Первый снежный пароль" }),
  ).toBeVisible();
  await expect(page.getByText("Загадка")).toBeVisible();
});
