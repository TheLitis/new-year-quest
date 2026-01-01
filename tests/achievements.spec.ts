import { expect, test } from "@playwright/test";

test("achievements show first win", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "nyq-progress-v1",
      JSON.stringify({ completedDays: [1] }),
    );
  });
  await page.goto("/achievements");
  const card = page.getByRole("heading", { name: "First Win" }).locator("..");
  await expect(card.getByText("Открыто")).toBeVisible();
});
