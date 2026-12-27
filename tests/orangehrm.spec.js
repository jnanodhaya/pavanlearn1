import { test, expect } from '@playwright/test';
import { orangeHrm } from '../test-data/loginData.js';

test('login to OrangeHRM', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill(orangeHrm.username);
  await page.getByPlaceholder('Password').fill(orangeHrm.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/dashboard/, { timeout: 15000 });
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});