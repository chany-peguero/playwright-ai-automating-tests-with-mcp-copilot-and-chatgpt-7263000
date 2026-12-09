// spec: specs/testing/delete-bug.md

import { test, expect } from '../fixtures/pages';

test.describe('Delete Bug', () => {
  let createdBugId = 0;
  let bugTitle = '';

  test.beforeEach(async ({ request, firstUser, loginPage, boardPage }) => {
    await loginPage.goto();
    await loginPage.login(firstUser.username, firstUser.password);

    bugTitle = `Delete selected bug ${Date.now()}`;
    const response = await request.post('/api/bugs', {
      data: {
        title: bugTitle,
        severity: 'mid',
        owner: firstUser.username,
        description: 'Fresh bug created for selected delete setup.',
      },
    });
    expect(response.ok()).toBeTruthy();
    const bug = await response.json();
    createdBugId = bug.id;
    await boardPage.reload();
  });

  test.afterEach(async ({ request }) => {
    if (createdBugId) {
      await request.delete(`/api/bugs/${createdBugId}`);
      createdBugId = 0;
    }
  });

  test('deletes the selected bug and closes the edit modal', async ({
    boardPage,
    editBugModal,
  }) => {
    await boardPage.clickBugByTitle(bugTitle);

    await expect(editBugModal.titleInput).toHaveValue(bugTitle);
    await editBugModal.delete();

    await expect(editBugModal.dialog).not.toBeVisible();
    await expect(boardPage.getBugRowByTitle(bugTitle)).not.toBeVisible();

    await boardPage.reload();
    await expect(boardPage.getBugRowByTitle(bugTitle)).not.toBeVisible();
  });
});
