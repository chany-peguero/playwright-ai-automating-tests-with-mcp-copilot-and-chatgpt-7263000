import { type Locator, type Page } from '@playwright/test';

export interface BugEditData {
  title?: string;
  severity?: string;
  state?: string;
  owner?: string;
  description?: string;
}

export class EditBugModal {
  readonly page: Page;
  readonly dialog: Locator;
  readonly titleInput: Locator;
  readonly severitySelect: Locator;
  readonly stateSelect: Locator;
  readonly ownerInput: Locator;
  readonly descriptionInput: Locator;
  readonly saveButton: Locator;
  readonly deleteButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: /Edit bug/ });
    this.titleInput = this.dialog.getByLabel('Title');
    this.severitySelect = this.dialog.getByLabel('Severity');
    this.stateSelect = this.dialog.getByLabel('State');
    this.ownerInput = this.dialog.getByLabel('Owner');
    this.descriptionInput = this.dialog.getByLabel('Description');
    this.saveButton = this.dialog.getByRole('button', { name: 'Save' });
    this.deleteButton = this.dialog.getByRole('button', { name: 'Delete' });
    this.cancelButton = this.dialog.getByRole('button', { name: 'Cancel' });
  }

  async fillBugForm(data: BugEditData) {
    if (data.title !== undefined) await this.titleInput.fill(data.title);
    if (data.severity !== undefined) await this.severitySelect.selectOption(data.severity);
    if (data.state !== undefined) await this.stateSelect.selectOption(data.state);
    if (data.owner !== undefined) await this.ownerInput.fill(data.owner);
    if (data.description !== undefined) await this.descriptionInput.fill(data.description);
  }

  async save() {
    await this.saveButton.click();
    await this.dialog.waitFor({ state: 'hidden' });
  }

  async delete() {
    await this.deleteButton.click();
    await this.dialog.waitFor({ state: 'hidden' });
  }

  async cancel() {
    await this.cancelButton.click();
    await this.dialog.waitFor({ state: 'hidden' });
  }
}