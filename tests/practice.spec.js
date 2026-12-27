// // @ts-check
// import { test, expect } from '@playwright/test';

// const test = require("node:test");

// test('opens the Amazon shopping cart', async ({ page }) => {
//   await page.goto('https://www.amazon.com');

//   await page.getByRole('link', { name: /items in cart/i }).click();

//   await expect(page).toHaveURL(/\/gp\/cart\/view\.html/);
//   await expect(page).toHaveTitle(/Shopping Cart/);
// });




import { test, expect } from '@playwright/test';


 test('verify valid credentials', async ({ page }) => {
await page.goto('URL');
await page.locator ('#userName').fill('value');
await page.locator ('passward').fill('sgsf');
await page.locator('Button').click();
await page.locator('Dashboard').toBevisible('')

});
