import {test,expect} from '@playwright/test';

// test ('handle Input',async({page})=>{

// test.setTimeout(60_000);

// await page.goto('https://testautomationpractice.blogspot.com/', {
//   waitUntil: 'domcontentloaded',
//   timeout: 60_000,
// });

// await expect(await page.locator('//input[@id="name"]')).toBeVisible();
// await expect(await page.locator('//input[@id="name"]')).toBeEmpty();
// await expect(await page.locator('//input[@id="name"]')).toBeEditable();
// await expect(await page.locator('//input[@id="name"]')).toBeEnabled();


// await page.locator('//input[@id="name"]').fill('jo');
// //await page.fill('//input[@id="name"]','Jnan')

// });



test('Handle Radio button', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Select Male radio button
    await page.locator('#male').check();

    // Validate Male is selected
    await expect(page.locator('#male')).toBeChecked();

    // Validate Female is not selected
    await expect(page.locator('#female')).not.toBeChecked();

    await page.waitForTimeout(5000);

});

