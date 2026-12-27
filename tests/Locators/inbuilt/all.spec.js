import { test, expect } from '@playwright/test';


// getByAltText


// test ('Built-inlocator',async({ page })=>{


// await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

// const logo =await page.getByAltText ('company-branding')
//  await expect(logo).toBeVisible();

    
// });


//============================================================


// GetByPlaceholder


test ('Built-inlocator',async({ page })=>{
 

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

const logo =await page.getByAltText ('company-branding')
 await expect(logo).toBeVisible({ timeout: 10000 });

// GetByPlaceholder
 
await page.getByPlaceholder ("Username").fill('Admin');
await page.getByPlaceholder ("Password").fill('admin123')

//getByRole

 await page.getByRole('button', { name: 'Login' }).click();

 await expect(page.getByText('Dashboard', { exact: true }).last()).toBeVisible({ timeout: 10000 });
    
});