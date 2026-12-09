import { readFileSync } from 'node:fs';
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BoardPage } from '../pages/BoardPage';
import { CreateBugModal } from '../pages/CreateBugModal';
import { EditBugModal } from '../pages/EditBugModal';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';
import { PlaywrightInstallationPage } from '../pages/PlaywrightInstallationPage';

type TestUser = {
  username: string;
  password: string;
};

// Declare fixture types for TypeScript support
type PagesFixtures = {
  firstUser: TestUser;
  loginPage: LoginPage;
  boardPage: BoardPage;
  createBugModal: CreateBugModal;
  editBugModal: EditBugModal;
  playwrightHomePage: PlaywrightHomePage;
  playwrightInstallationPage: PlaywrightInstallationPage;
};

// Create and export custom test function with fixtures
export const test = base.extend<PagesFixtures>({
  // eslint-disable-next-line no-empty-pattern
  firstUser: async ({}, use) => {
    const users = JSON.parse(
      readFileSync(new URL('../../users.json', import.meta.url), 'utf8')
    ) as TestUser[];
    const firstUser = users[0];
    if (!firstUser) throw new Error('users.json must contain at least one test user.');
    await use(firstUser);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
    // Cleanup happens automatically
  },

  boardPage: async ({ page }, use) => {
    const boardPage = new BoardPage(page);
    await use(boardPage);
  },

  createBugModal: async ({ page }, use) => {
    const modal = new CreateBugModal(page);
    await use(modal);
  },

  editBugModal: async ({ page }, use) => {
    const modal = new EditBugModal(page);
    await use(modal);
  },

  playwrightHomePage: async ({ page }, use) => {
    await use(new PlaywrightHomePage(page));
  },

  playwrightInstallationPage: async ({ page }, use) => {
    await use(new PlaywrightInstallationPage(page));
  },
});

export { expect } from '@playwright/test';