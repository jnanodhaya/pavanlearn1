
// const { test, expect } = require('@playwright/test');

// test('verify valid credentials', async ({ page }) => {

//     await page.goto('URL');

//     await page.locator('#userName').fill('value');

//     await page.locator('#password').fill('sgsf');

//     await page.locator('button').click();

//     await expect(page.locator('text=Dashboard')).toBeVisible();

// });


import { test, expect } from '@playwright/test';


test ('verify valid credentials', async ({page}) => {
await page.goto('URL');
await page.locator ('#userName').fill('value');
await page.locator ('passward').fill('sgsf');
await page.locator('Button').click();
await expect(page.locator('text=Dashboard')).toBeVisible();

});