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

test("user can update a searched bug, create a bug, and log out", async ({
  page,
  request,
}) => {
  const existingBugTitle = `Playwright searchable bug ${Date.now()}`;
  const newBugTitle = `Playwright-created bug ${Date.now()}`;

  const seedResponse = await request.post("/api/bugs", {
    data: {
      title: existingBugTitle,
      severity: "low",
      owner: user.username,
      description: "Seed bug for the Playwright update workflow.",
    },
  });
  expect(seedResponse.ok()).toBeTruthy();

  await page.goto("/login");
  await page.getByLabel("Username").fill(user.username);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/\/board$/);

  await page.getByLabel("Search bugs by title").fill(existingBugTitle);
  const existingBugRow = page.locator("tbody tr").filter({
    hasText: existingBugTitle,
  });
  await expect(existingBugRow).toBeVisible();
  await existingBugRow.click();

  const editDialog = page.getByRole("dialog");
  await editDialog.getByLabel("Severity").selectOption("high");
  await editDialog.getByLabel("State").selectOption("closed");
  await editDialog.getByRole("button", { name: "Save" }).click();
  await expect(editDialog).toHaveCount(0);
  await expect(existingBugRow).toHaveCount(0);

  await page.getByRole("button", { name: "Closed", exact: true }).click();
  await expect(existingBugRow).toBeVisible();
  await expect(existingBugRow).toContainText("HIGH");

  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("button", { name: "New Bug" }).click();

  const createDialog = page.getByRole("dialog");
  await createDialog.getByLabel("Title").fill(newBugTitle);
  await createDialog.getByLabel("Severity").selectOption("mid");
  await createDialog.getByLabel("Owner").fill(user.username);
  await createDialog
    .getByLabel("Description")
    .fill("Created by the Playwright end-to-end test.");
  await createDialog.getByRole("button", { name: "Save" }).click();
  await expect(createDialog).toHaveCount(0);

  const newBugRow = page.locator("tbody tr").filter({ hasText: newBugTitle });
  await expect(newBugRow).toContainText("MID");
  await expect(newBugRow).toContainText(user.username);

  await page.getByRole("button", { name: "Logout" }).click();
  await expect(page).toHaveURL(/\/login$/);
});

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
  const bugRow = page.locator("tbody tr").filter({ hasText: bugTitle });
  await expect(bugRow).toContainText("HIGH");
  await expect(bugRow).toContainText(user.username);
});
