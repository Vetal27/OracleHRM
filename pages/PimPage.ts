import { Page, expect } from '@playwright/test';

export class PimPage {
  constructor(private page: Page) {}

  async openAddEmployee() {
    await this.page.getByRole('link', { name: 'PIM' }).click();
    await this.page.getByRole('link', { name: 'Add Employee' }).click();
    await expect(
      this.page.getByRole('heading', { name: 'Add Employee' })
    ).toBeVisible();
  }

  async addEmployee(
    firstName: string,
    middleName: string,
    lastName: string
  ) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Middle Name').fill(middleName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
  }

  async assertEmployeeCreated() {
    await this.page.getByRole('button', { name: 'Save' }).click();
    await this.page.waitForLoadState('networkidle');    
  }
  
  async editMiddleName(newMiddleName: string) {
    const middleNameInput = this.page.locator(
        'input[placeholder="Middle Name"]'
    );
    await expect(middleNameInput).toBeVisible();
    await middleNameInput.fill(newMiddleName);
    await this.page.getByRole('button', { name: 'Save' }).click();
  }
  async assertMiddleName(expected: string) {
    const middleNameInput = this.page.locator(
        'input[placeholder="Middle Name"]'
    );
    await expect(middleNameInput).toHaveValue(expected);
  }
}
