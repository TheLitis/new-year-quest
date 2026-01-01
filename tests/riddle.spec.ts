import { expect, test } from "@playwright/test";

test("solve riddle and get reward", async ({ page }) => {
  await page.goto("/day/01?unlocked=1");
  await page.getByTestId("riddle-input").fill("snow");
  await page.getByTestId("riddle-submit").click();
  await expect(page.getByText("Северный огонек")).toBeVisible();
});
