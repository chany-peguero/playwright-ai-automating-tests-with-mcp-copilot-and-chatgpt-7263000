import { test, expect } from './fixtures/pages';

test('Playwright home page has the expected title', async ({ playwrightHomePage }) => {
  await playwrightHomePage.goto();

  await expect(playwrightHomePage.page).toHaveTitle(/Playwright/);
});

test('Get started opens the installation guide', async ({
  playwrightHomePage,
  playwrightInstallationPage,
}) => {
  await playwrightHomePage.goto();
  await playwrightHomePage.openInstallationGuide();

  await expect(playwrightInstallationPage.installationHeading).toBeVisible();
});
