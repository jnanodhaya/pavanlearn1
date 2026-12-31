import { test, expect } from '@playwright/test';

test('uploads a file', async ({ page }) => {
  await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html');

  const fileInput = page.locator('input[name="upfile"]');
  await fileInput.setInputFiles('tests/uploadFiles/testfiles1.pdf');
  await expect(fileInput).toHaveValue(/testfiles1\.pdf$/);

  await page.locator('input[name="note"]').fill('Playwright upload test');

  const [response] = await Promise.all([
    page.waitForResponse((res) => res.url().includes('fup.cgi')),
    page.getByRole('button', { name: 'Press' }).click()
  ]);

  expect(response.ok()).toBeTruthy();
});
