import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test.describe('Edit Employee', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('Admin', 'admin123');
    await loginPage.assertDashboardVisible();
  });

  test('Edit employee middle name', async ({ page }) => {
    const pimPage = new PimPage(page);

    await pimPage.openAddEmployee();

    const firstName = 'Vitali';
    const lastName = `Auto${Date.now()}`;

    await pimPage.addEmployee(firstName, 'QA', lastName);
    await pimPage.assertEmployeeCreated();

    const updatedMiddleName = 'Automation';

    await pimPage.editMiddleName(updatedMiddleName);
    await pimPage.assertMiddleName(updatedMiddleName);
  });

});
