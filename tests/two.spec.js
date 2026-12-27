import { test, expect } from '@playwright/test';

test('verify title',async({page})=> {

await page.goto ('https://demoblaze.com/index.html')

const pageTitle=await page. title();
console.log('page title is:', pageTitle);

await expect (page).toHaveTitle('STORE');

const pageURL= page.url();
await expect(page).toHaveURL('https://demoblaze.com/index.html');

await page.close();


} )