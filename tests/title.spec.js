// @ts-check
import { test, expect } from '@playwright/test';

test('Google page has the expected title', async ({ page }) => {
  await page.goto('https://www.google.com/');

  await expect(page).toHaveTitle('Google');
});
