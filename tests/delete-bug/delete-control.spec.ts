// spec: specs/testing/delete-bug.md

import { test, expect } from '../fixtures/pages';

test.describe('Delete Bug', () => {
  let createdBugId = 0;
  let bugTitle = '';

  test.beforeEach(async ({ page, request, loginPage }) => {
    await loginPage.loginWithFirstUser();

    bugTitle = `Delete control bug ${Date.now()}`;
    const response = await request.post('/api/bugs', {
      data: {
        title: bugTitle,
        severity: 'mid',
        owner: 'buggy',
        description: 'Fresh bug created for delete control setup.',
      },
    });
    expect(response.ok()).toBeTruthy();
    const bug = await response.json();
    createdBugId = bug.id;
    await page.reload();
  });

  test.afterEach(async ({ request }) => {
    if (createdBugId) {
      await request.delete(`/api/bugs/${createdBugId}`);
      createdBugId = 0;
    }
  });

  test('shows the delete control in the edit modal', async ({ boardPage, editBugModal }) => {
    await boardPage.clickBugByTitle(bugTitle);

    await expect(editBugModal.dialog).toBeVisible();
    await expect(editBugModal.titleInput).toHaveValue(bugTitle);
    await expect(editBugModal.deleteButton).toBeVisible();
    await expect(editBugModal.deleteButton).toBeEnabled();
  });
});
