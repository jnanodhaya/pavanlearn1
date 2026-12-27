import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('login to OrangeHRM using page object', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.login('Admin', 'admin123');

  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
