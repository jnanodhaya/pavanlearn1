import { test, expect } from '@playwright/test';

test('Locators', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
//await expect(page).toHaveTitle('STORE');

// both are correct 
//await page.locator ('id=login2').click();
// await page.click ('id=login2')


//Provide userName 
await page.locator('#loginusername').fill('dfgg')
// await page.type('#loginusername','govinda')
// await page.fill('#loginusername','govinda')


//Provide Password
await page.locator('#loginpassword').fill('dfgg')
// await page.type('#loginusername','govinda')
//await page.fill("input[id='loginpassword']", 'sr123')




});
