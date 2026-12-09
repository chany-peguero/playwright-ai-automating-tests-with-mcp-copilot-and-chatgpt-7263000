import { type Locator, type Page } from '@playwright/test';

export class PlaywrightInstallationPage {
  readonly page: Page;
  readonly installationHeading: Locator;
  readonly tableOfContents: Locator;

  constructor(page: Page) {
    this.page = page;
    this.installationHeading = page.getByRole('heading', { name: 'Installation' });
    this.tableOfContents = page.locator('article div.markdown ul > li > a');
  }
}
