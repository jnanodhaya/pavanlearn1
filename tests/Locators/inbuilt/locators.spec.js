import { test, expect } from '@playwright/test';


// getByAltText


// test ('Built-inlocator',async({ page })=>{


// await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

// const logo =await page.getByAltText ('company-branding')
//  await expect(logo).toBeVisible();

    
// });


//============================================================


// GetByPlaceholder


test('Built-in locator', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  const logo = page.getByAltText('company-branding');
  await expect(logo).toBeVisible();

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  const name = await page.locator('.oxd-userdropdown-name').textContent();
  await expect(page.getByText(name)).toBeVisible();
});