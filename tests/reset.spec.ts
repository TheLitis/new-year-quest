import { expect, test } from "@playwright/test";

test("reset progress clears completed days", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "nyq-progress-v1",
      JSON.stringify({ completedDays: [1, 2] }),
    );
  });
  await page.goto("/");
  await expect(page.getByText("2/24 дней")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByTestId("reset-progress").click();
  await expect(page.getByText("0/24 дней")).toBeVisible();
});
