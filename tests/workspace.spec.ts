import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("demo loads with geometric issues and exports a priced CSV", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Havel Studio Kitchen").first()).toBeVisible();
  await expect(page.getByTestId("plan-editor")).toBeVisible();
  await expect(page.getByTestId("verification-issue").first()).toBeVisible();
  expect(await page.getByTestId("verification-issue").count()).toBeGreaterThan(0);
  await expect(page.getByText("Door swing blocked", { exact: false }).first()).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export CSV", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("forma-furniture-list.csv");
  const content = await readFile((await download.path())!, "utf8");
  expect(content).toContain("KT-B60-GR");
  expect(content).toContain("Unit price EUR");
  expect(content).toContain("TOTAL");
});
