import { test, expect } from './fixtures/pages';

test.describe("BuggyBoard login", () => {
  test("logs in as the first user", { tag: '@seed' }, async ({
    firstUser,
    loginPage,
    boardPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(firstUser.username, firstUser.password);

    await expect(loginPage.page).toHaveURL(/\/board$/);
    await expect(boardPage.newBugButton).toBeVisible();
  });
});
