import { test, expect } from '../fixtures/pages';

test.describe("BuggyBoard create bug form", () => {
  test.beforeEach(async ({ firstUser, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(firstUser.username, firstUser.password);
  });

  test("shows the create form with default values", async ({
    boardPage,
    createBugModal,
    firstUser,
  }) => {
    await boardPage.clickNewBugButton();

    await expect(createBugModal.dialog).toBeVisible();
    await expect(createBugModal.titleInput).toBeVisible();
    await expect(createBugModal.severitySelect).toBeVisible();
    await expect(createBugModal.ownerInput).toBeVisible();
    await expect(createBugModal.descriptionInput).toBeVisible();
    await expect(createBugModal.saveButton).toBeVisible();
    await expect(createBugModal.cancelButton).toBeVisible();
    await expect(createBugModal.closeButton).toBeVisible();
    await expect(createBugModal.selectedSeverity).toHaveText('MID');
    await expect(createBugModal.ownerInput).toHaveValue(firstUser.username);
    await expect(createBugModal.titleInput).toHaveValue('');
    await expect(createBugModal.descriptionInput).toHaveValue('');
  });
});
