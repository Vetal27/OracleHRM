import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test.describe('Add Employee', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('Admin', 'admin123');
    await loginPage.assertDashboardVisible();
  });

  test('Create new employee', async ({ page }) => {
    const pimPage = new PimPage(page);

    await pimPage.openAddEmployee();

    await pimPage.addEmployee(
      'Vitali',
      'QA',
      `Auto${Date.now()}`
    );

    await pimPage.assertEmployeeCreated();
  });

});
