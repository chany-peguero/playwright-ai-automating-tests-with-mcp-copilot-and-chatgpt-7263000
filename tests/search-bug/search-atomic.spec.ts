import { test, expect } from '../fixtures/pages';

const bugData = [
  { title: 'Login page crashes on empty password', severity: 'HIGH', owner: 'buggy', description: 'App crashes when submitting an empty password on login.' },
  { title: 'Login page redirect fails after auth', severity: 'MID', owner: 'buggy', description: 'User is not redirected to board after successful login.' },
  { title: 'Login page error message not shown', severity: 'LOW', owner: 'buggy', description: 'No error message appears for invalid credentials.' },
  { title: 'Login page enter key stops working', severity: 'MID', owner: 'buggy', description: 'Enter key does not submit the login form.' },
  { title: 'Board page fails to load', severity: 'HIGH', owner: 'buggy', description: 'The bug board is empty even when bugs exist in the database.' },
  { title: 'Search field disappears on page resize', severity: 'LOW', owner: 'buggy', description: 'The search input is not visible after resizing the window.' },
  { title: 'Severity dropdown missing on create page', severity: 'MID', owner: 'buggy', description: 'The severity dropdown does not render in the create bug modal.' },
  { title: 'Create page modal does not close on cancel', severity: 'LOW', owner: 'buggy', description: 'The create bug modal stays open after clicking Cancel.' },
  { title: 'Title bar logo missing on page load', severity: 'LOW', owner: 'buggy', description: 'The logo image does not appear in the title bar.' },
  { title: 'Sort resets on page refresh', severity: 'MID', owner: 'buggy', description: 'Sorting order is lost when the page is refreshed.' },
];

const loginBugTitles = [
  'Login page crashes on empty password',
  'Login page redirect fails after auth',
  'Login page error message not shown',
  'Login page enter key stops working',
];

const nonLoginBugTitles = [
  'Board page fails to load',
  'Search field disappears on page resize',
  'Severity dropdown missing on create page',
  'Create page modal does not close on cancel',
  'Title bar logo missing on page load',
  'Sort resets on page refresh',
];

test.describe('Search Bug', () => {
  let createdBugIds: number[] = [];

  test.beforeEach(async ({ request, firstUser, loginPage, boardPage }) => {
    await loginPage.goto();
    await loginPage.login(firstUser.username, firstUser.password);

    createdBugIds = [];
    for (const bug of bugData) {
      const response = await request.post('/api/bugs', {
        data: { ...bug, owner: firstUser.username },
      });
      expect(response.ok()).toBeTruthy();
      const body = await response.json();
      createdBugIds.push(body.id);
    }

    await boardPage.reload();
  });

  test.afterEach(async ({ request }) => {
    for (const id of createdBugIds) {
      await request.delete(`/api/bugs/${id}`);
    }
    createdBugIds = [];
  });

  test('shows all bugs whose titles match the search term', async ({ boardPage }) => {
    await boardPage.searchByTitle('page');

    for (const bug of bugData) {
      await expect(boardPage.getBugCellByTitle(bug.title)).toBeVisible();
    }
  });

  test('shows only bugs whose titles match the search term', async ({ boardPage }) => {
    await boardPage.searchByTitle('login');

    for (const title of loginBugTitles) {
      await expect(boardPage.getBugCellByTitle(title)).toBeVisible();
    }
    for (const title of nonLoginBugTitles) {
      await expect(boardPage.getBugCellByTitle(title)).not.toBeVisible();
    }
  });

  test('shows a no-results message when no bug titles match', async ({ boardPage }) => {
    await boardPage.searchByTitle('xyzzy');

    await expect(boardPage.getNoResultsMessage()).toBeVisible();
    for (const bug of bugData) {
      await expect(boardPage.getBugCellByTitle(bug.title)).not.toBeVisible();
    }
  });
});
