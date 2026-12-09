import { type Locator, type Page } from '@playwright/test';

export class BoardPage {
  readonly page: Page;
  readonly newBugButton: Locator;
  readonly searchInput: Locator;
  readonly clearSearchButton: Locator;
  readonly bugsTable: Locator;
  readonly stateFilter: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newBugButton = page.getByRole('button', { name: 'New Issue' });
    this.searchInput = page.getByLabel('Search bugs by title');
    this.clearSearchButton = page.getByRole('button', { name: 'Clear search' });
    this.bugsTable = page.getByRole('table', { name: 'Bugs' });
    this.stateFilter = page.getByRole('group', { name: 'Filter by bug state' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async goto() {
    await this.page.goto('/board');
  }

  async clickNewBugButton() {
    await this.newBugButton.click();
  }

  async searchByTitle(searchTerm: string) {
    await this.searchInput.fill(searchTerm);
  }

  async clearSearch() {
    await this.clearSearchButton.click();
  }

  async filterByState(state: 'Open' | 'Closed') {
    await this.stateFilter.getByRole('button', { name: state, exact: true }).click();
  }

  async clickBugByTitle(title: string) {
    await this.getBugRowByTitle(title).click();
  }

  getBugRowByTitle(title: string): Locator {
    return this.bugsTable.getByRole('button').filter({ hasText: title });
  }

  getBugCellByTitle(title: string): Locator {
    return this.bugsTable.getByRole('cell', { name: title, exact: true });
  }

  getNoResultsMessage(): Locator {
    return this.bugsTable.getByRole('cell', { name: 'No bugs matched.', exact: true });
  }

  async logout() {
    await this.logoutButton.click();
  }

  async reload() {
    await this.page.reload();
  }
}