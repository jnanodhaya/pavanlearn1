import {test,expect} from '@playwright/test';

test ('Soft',async({page})=>{

await page.goto ('https://demoblaze.com/index.html');


// hard assertion here it will pass
await expect(page).toHaveTitle('STORE');
await expect(page).toHaveURL('https://demoblaze.com/index.html');
await expect(page.locator('.navbar-brand')).toBeVisible();

// hard assertion here it will fail because title i gave wrong 
// await expect(page).toHaveTitle('STORE123');
// await expect(page).toHaveURL('https://demoblaze.com/index.html');
// await expect(page.locator('.navbar-brand')).toBeVisible();


// soft assertion here it will pass
await expect.soft(page).toHaveTitle('STORE');
await expect.soft(page).toHaveURL('https://demoblaze.com/index.html');
await expect.soft(page.locator('.navbar-brand')).toBeVisible();
// soft assertion here it will fail but it not stop execution

// await expect.soft(page).toHaveTitle('STORE000');
// await expect.soft(page).toHaveURL('https://demoblaze.com/index.html');
// await expect.soft(page.locator('.navbar-brand')).toBeVisible();


});