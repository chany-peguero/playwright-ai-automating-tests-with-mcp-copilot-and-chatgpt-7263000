// spec: specs/testing/delete-bug.md

import { test, expect } from '../fixtures/pages';

test.describe('Delete Bug', () => {
  let createdBugIds: number[] = [];
  let firstBugTitle = '';
  let secondBugTitle = '';

  test.beforeEach(async ({ page, request, loginPage }) => {
    await loginPage.loginWithFirstUser();

    const suffix = Date.now();
    firstBugTitle = `Delete first bug ${suffix}`;
    secondBugTitle = `Keep second bug ${suffix}`;
    createdBugIds = [];

    for (const title of [firstBugTitle, secondBugTitle]) {
      const response = await request.post('/api/bugs', {
        data: {
          title,
          severity: 'low',
          owner: 'buggy',
          description: 'Fresh bug created for isolated delete setup.',
        },
      });
      expect(response.ok()).toBeTruthy();
      const bug = await response.json();
      createdBugIds.push(bug.id);
    }

    await page.reload();
  });

  test.afterEach(async ({ request }) => {
    for (const id of createdBugIds) {
      await request.delete(`/api/bugs/${id}`);
    }
    createdBugIds = [];
  });

  test('deleting one bug leaves the other bugs unchanged', async ({
    boardPage,
    editBugModal,
  }) => {
    await boardPage.clickBugByTitle(firstBugTitle);
    await editBugModal.delete();

    await expect(await boardPage.getBugRowByTitle(firstBugTitle)).not.toBeVisible();
    await expect(await boardPage.getBugRowByTitle(secondBugTitle)).toBeVisible();
  });
});
