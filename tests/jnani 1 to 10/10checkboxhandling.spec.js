import {test,expect} from '@playwright/test';

test ('handle Input',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

//Single checkbox
await page.locator('//input[@id="wednesday" and @type="checkbox"]').check();
//await expect.check('//input[@id="wednesday" and @type="checkbox"]');

expect(await page.locator('//input[@id="wednesday" and @type="checkbox"]')).toBeChecked();
expect(await page.locator('//input[@id="wednesday" and @type="checkbox"]').isChecked()).toBeChecked();
expect(await page.locator('//input[@id="sunday" and @type="checkbox"]').isChecked()).toBeFalsy();

//Multiple Checkboxes

const checkboxloctors=[

'//input[@id="wednesday" and @type="checkbox"]',
'//input[@id="sunday" and @type="checkbox"]',
'//input[@id="Friday" and @type="checkbox"]'

];

for (const locator of checkboxloctors){

    await page.locator(locator).check();

}


await page.waitForTimeout(5000);


});




// Check the checkbox
//await page.getByLabel('I agree to the terms above').check();

// Assert the checked state
//await expect(page.getByLabel('Subscribe to newsletter')).toBeChecked();


//this is running used github copilot
//import { test, expect } from '@playwright/test';

// test('handle checkboxes', async ({ page }) => {
//   await page.goto('https://testautomationpractice.blogspot.com/');

//   const wednesday = page.getByRole('checkbox', { name: 'Wednesday' });
//   const sunday = page.getByRole('checkbox', { name: 'Sunday' });
//   const friday = page.getByRole('checkbox', { name: 'Friday' });

//   await expect(sunday).not.toBeChecked();

//   await wednesday.check();
//   await expect(wednesday).toBeChecked();

//   for (const checkbox of [wednesday, sunday, friday]) {
//     await checkbox.check();
//   }

//   await expect(wednesday).toBeChecked();
//   await expect(sunday).toBeChecked();
//   await expect(friday).toBeChecked();
// });
