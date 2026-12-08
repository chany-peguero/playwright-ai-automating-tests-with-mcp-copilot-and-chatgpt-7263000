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

test.describe("BuggyBoard login", () => {
  test("logs in as the first user", {tag: '@seed' }, async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Username").fill(user.username);
    await page.getByLabel("Password").fill(user.password);
    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(page).toHaveURL(/\/board$/);
    await expect(
      page.getByRole("button", { name: "New Issue" })
    ).toBeVisible();
  });
});
