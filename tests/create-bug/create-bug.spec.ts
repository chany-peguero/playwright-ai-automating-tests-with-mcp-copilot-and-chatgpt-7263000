import { test, expect } from '../fixtures/pages';

test('user can update the severity and state of a searched bug', async ({
  request,
  firstUser,
  loginPage,
  boardPage,
  editBugModal,
}) => {
  const bugTitle = `Playwright searchable bug ${Date.now()}`;
  const createResponse = await request.post('/api/bugs', {
    data: {
      title: bugTitle,
      severity: 'low',
      owner: firstUser.username,
      description: 'Seed bug for the Playwright update workflow.',
    },
  });
  expect(createResponse.ok()).toBeTruthy();
  const bug = (await createResponse.json()) as { id: number };

  try {
    await loginPage.goto();
    await loginPage.login(firstUser.username, firstUser.password);
    await boardPage.searchByTitle(bugTitle);
    await expect(boardPage.getBugRowByTitle(bugTitle)).toBeVisible();
    await boardPage.clickBugByTitle(bugTitle);

    await expect(editBugModal.titleInput).toHaveValue(bugTitle);
    await editBugModal.fillBugForm({ severity: 'high', state: 'closed' });
    await editBugModal.save();

    await boardPage.filterByState('Closed');
    await expect(boardPage.getBugRowByTitle(bugTitle)).toContainText('HIGH');
  } finally {
    const cleanupResponse = await request.delete(`/api/bugs/${bug.id}`);
    expect(cleanupResponse.ok()).toBeTruthy();
  }
});

test('user can create a bug from the board', async ({
  firstUser,
  loginPage,
  boardPage,
  createBugModal,
}) => {
  const bugTitle = `Playwright-created bug ${Date.now()}`;

  await loginPage.goto();
  await loginPage.login(firstUser.username, firstUser.password);
  await boardPage.clickNewBugButton();
  await createBugModal.fillBugForm({
    title: bugTitle,
    severity: 'high',
    owner: firstUser.username,
    description: 'Created by the Playwright end-to-end test.',
  });
  await createBugModal.submit();

  const bugRow = boardPage.getBugRowByTitle(bugTitle);
  await expect(bugRow).toContainText('HIGH');
  await expect(bugRow).toContainText(firstUser.username);
});

test('user can log out from the board', async ({ firstUser, loginPage, boardPage }) => {
  await loginPage.goto();
  await loginPage.login(firstUser.username, firstUser.password);
  await boardPage.logout();

  await expect(loginPage.page).toHaveURL(/\/login$/);
});
