import { Page, Locator } from '@playwright/test';

export class CustomerPage {
  private page: Page;
  readonly customersCardButton: Locator;
  readonly accountTypeLabel: Locator;
  readonly virtualAccountsButton: Locator;
  readonly faydaAccountsButton: Locator;
  private searchInput: Locator;
  private searchButton: Locator;
  private readonly customerTable: Locator;
  private readonly customerRows: Locator;
  private readonly customerCell: Locator;
  private url: string;

  constructor(page: Page) {
    this.page = page;

    // ✅ This finds the button inside the card with "Customers" title
   // this.customersCardButton = page.locator('div.group.relative:has(h4:text("Customers")) button');
    this.customersCardButton = page.locator('a[href="/customers"] div.group', {
  has: page.locator('h4', { hasText: 'Customers' })
});

    this.accountTypeLabel = page.locator('div.flex.items-center.gap-5.overflow-auto');
    this.virtualAccountsButton = page.locator('button:has-text("Virtual Accounts")');
    this.faydaAccountsButton = page.locator('button:has-text("Fayda Accounts")');
    this.searchInput = page.locator('input[placeholder="Search by customer ID, phone number or customer name"]');
    this.searchButton = page.locator('button.eagle-ui-button');
    this.customerTable = page.locator('table.eagle-ui-table');
    this.customerRows = page.locator('tbody.rc-table-tbody > tr.rc-table-row');
    this.customerCell = page.locator('tbody.rc-table-tbody > tr.rc-table-row > td.rc-table-cell');
    this.url = '/customers';
  }

  async clickCustomersCardButton(): Promise<void> {
    await this.customersCardButton.waitFor({ state: 'visible', timeout: 60000 });
    await this.customersCardButton.click();
  }

  async clickAccountTypeLabel(): Promise<void> {
    await this.accountTypeLabel.click();
  }

  async clickVirtualAccounts(): Promise<void> {
    await this.virtualAccountsButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.virtualAccountsButton.click();
  }

  async clickFaydaAccounts(): Promise<void> {
    await this.faydaAccountsButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.faydaAccountsButton.click();
  }

  async enterSearchTerm(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  async clickSearchButton(): Promise<void> {
    await this.searchButton.click();
  }

  async getCustomerRows(): Promise<Locator> {
    return this.customerRows;
  }

  getBranchStatus(): Locator {
    return this.customerCell.nth(8);
  }

  getCustomerIds(): Locator {
    return this.customerCell.first();
  }

  getCustomerName(): Locator {
    return this.customerCell.nth(1);
  }
}
