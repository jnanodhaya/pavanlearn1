import { test, expect } from '@playwright/test';

test('handle checkboxes', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const wednesday = page.getByRole('checkbox', { name: 'Wednesday' });
  const sunday = page.getByRole('checkbox', { name: 'Sunday' });
  const friday = page.getByRole('checkbox', { name: 'Friday' });

  await expect(sunday).not.toBeChecked();

  await wednesday.check();
  await expect(wednesday).toBeChecked();

  for (const checkbox of [wednesday, sunday, friday]) {
    await checkbox.check();
  }

  await expect(wednesday).toBeChecked();
  await expect(sunday).toBeChecked();
  await expect(friday).toBeChecked();
});
