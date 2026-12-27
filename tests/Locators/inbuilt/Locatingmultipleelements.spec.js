import {test , expect} from '@playwright/test';

// test ('Multiple elements',async ({ page })=>{

// await page.goto('https://www.demoblaze.com/index.html', { waitUntil: 'domcontentloaded' });

// const links = page.locator('a');
// await expect(links).not.toHaveCount(0);

// const linkTexts = await links.allTextContents();
// for (const linkText of linkTexts) {
//   console.log(linkText);
// }



// });

/////////// pavan I wrote
test ('Multiple elements',async ({ page })=>{

await page.goto ('https://www.demoblaze.com/index.html');

const links = await page.$$('a')

for (const link of links){

const linkstext = await link.contextText()
  console.log(linkstext);
}



});