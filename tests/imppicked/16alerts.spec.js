import {test,expect} from '@playwright/test';

test.skip('Alert with ok',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');


//Enabling dialog window handler
page.on('dialog',async(dialog)=>{

expect(dialog.type()).toContain();
expect(dialog.message()).toContain('I am an alert box');
await dialog.accept();

})

await page.locator('//button[text()="Simple Alert"]').click();
await page.waitForTimeout(5000);


});

test.skip('Confirmation dialog-alert with OK and Cancel',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');


//Enabling dialog window handler
page.on('dialog',async(dialog)=>{

expect(dialog.type()).toContain('confirm');
expect(dialog.message()).toContain('Press a button!');
await dialog.accept();
//await dialog.dismiss();

})

await page.locator('//button[@id="confirmBtn"]').click();
await expect(await page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!')

await page.waitForTimeout(5000);

});

test('Prompt dialog-alert ',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');


//Enabling dialog window handler
page.on('dialog',async(dialog)=>{

// expect(dialog.type()).toContain('confirm');
// expect(dialog.message()).toContain('Press a button!');
//expect(dialog.defaultValue()).toContain('Harry Potter')
await dialog.accept('Harry Potter');
//await dialog.dismiss();

})

await page.locator('//button[text()="Prompt Alert"]').click();
await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello Harry Potter! How are you today?')

await page.waitForTimeout(5000);

});