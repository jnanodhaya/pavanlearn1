import {test, expect} from '@playwright/test';

test ('Built-in-locators ',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')


const logo= await page.getByAltText('company-branding')
await expect(logo).toBeVisible()

await page.getByPlaceholder('Username').fill('Admin');
await page.getByPlaceholder('Password').fill('admin123');
await page.getByRole('button', { name: 'Login' }).click();
await page.waitForTimeout(5000);
// await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

 await expect(await page.getByText('manda user')).toBeVisible();
 //another expect
//  const user = await page.getByText('manda user')
//  await expect(user).toBeVisible();

//await expect(page.getByRole('heading', { name: 'My Info' })).toBeVisible();
//await page.getByLabel('Employee Full Name')

});