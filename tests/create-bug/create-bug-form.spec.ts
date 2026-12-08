import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

type User = {
  username: string;
  password: string;
};

const users = JSON.parse(
  readFileSync(new URL("../../users.json", import.meta.url), "utf8")
) as User[];
const user = users[0];

test.describe("BuggyBoard create bug form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Username").fill(user.username);
    await page.getByLabel("Password").fill(user.password);
    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(page).toHaveURL(/\/board$/);
  });

  test("shows the create form with default values", async ({ page }) => {
    await page.getByRole("button", { name: "New Issue" }).click();

    const dialog = page.getByRole("dialog", { name: "Create bug" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByLabel("Title")).toBeVisible();
    await expect(dialog.getByLabel("Severity")).toBeVisible();
    await expect(dialog.getByLabel("Owner")).toBeVisible();
    await expect(dialog.getByLabel("Description")).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Save" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close" })).toBeVisible();

    await expect(
      dialog.getByLabel("Severity").locator("option:checked")
    ).toHaveText("MID");
    await expect(dialog.getByLabel("Owner")).toHaveValue(user.username);
    await expect(dialog.getByLabel("Title")).toHaveValue("");
    await expect(dialog.getByLabel("Description")).toHaveValue("");
  });
});
