import {test, expect} from '@playwright/test'


test('Upload file singl', async({page})=>{
    
await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html')
await page.waitForSelector('//input[@name="upfile"]')
await page.locator('//input[@name="upfile"]').click();
await page.waitForTimeout(5000)


await page.locator('//input[@name="note"]').setInputFiles('tests/uploadFiles/testfiles1.pdf')



});
