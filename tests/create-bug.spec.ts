import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

type User = {
  username: string;
  password: string;
};

const users = JSON.parse(
  readFileSync(new URL("../users.json", import.meta.url), "utf8")
) as User[];
const user = users[0];

test("user can log in and create a bug", async ({ page }) => {
  const bugTitle = `Playwright-created bug ${Date.now()}`;

  await page.goto("/login");
  await page.getByLabel("Username").fill(user.username);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/\/board$/);
  await page.getByRole("button", { name: "New Bug" }).click();

  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Title").fill(bugTitle);
  await dialog.getByLabel("Severity").selectOption("high");
  await dialog.getByLabel("Owner").fill(user.username);
  await dialog
    .getByLabel("Description")
    .fill("Created by the Playwright end-to-end test.");
  await dialog.getByRole("button", { name: "Save" }).click();

  await expect(dialog).toHaveCount(0);
  const bugRow = page.getByRole("row").filter({ hasText: bugTitle });
  await expect(bugRow).toContainText("HIGH");
  await expect(bugRow).toContainText(user.username);
});
