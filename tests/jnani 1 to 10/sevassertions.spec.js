import { test, expect } from '@playwright/test';

test('register page URL', async ({ page }) => {
await page.goto('https://demo.nopcommerce.com/register');

//1) toHaveURL         Page has URL
await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

//2)toHaveTitle       Page has title
await expect(page).toHaveTitle('nopCommerce demo store. Register')

//3) .toBeVisible()          Element is visible
const logoElement=await page('.header-logo')
await expect(logoElement).toBeVisible()

//4 .toBeChecked() toBeChecked  radio button

const maleradioButton = await page.locator('#gender-male')
await maleradioButton.click(); //Radio button 

await expect(maleradioButton).toBeChecked()

// checkbox

const checkbox=await page.locator('#NewsLetterSubscriptions_0__IsActive');
await expect(checkbox).toBeChecked()

//6).toHaveAttribute 

const regButton= await page.locator('register-button');
await expect(regButton).toHaveAttribute('type','submit')

//7) .toHaveText


await expect(await page.locator('//h1[text()="Register"]')).toHaveText('Register')


//8).toHaveContain
await expect(await page.locator('//h1[text()="Register"]')).toHaveContainText('Reg')

//9) .toHaveValue Input has a value

const emailInput=await page.locator(('#Email'));
await emailInput.fill('test#@gmail.com')
await expect(emailInput).toHaveValue('test#@gmail.com')

// 10) .toHaveCount

const options=await page.locator('Maindropdown')
await expect(options).toHaveCount(13)

});


//negative

// await expect(locator).not.toBeChecked()
// await expect(locator).not.toHaveText('Expected text')
