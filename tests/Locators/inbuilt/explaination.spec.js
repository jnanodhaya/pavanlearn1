

// page.getByRole() to locate by explicit and implicit accessibility attributes.

// <h3>Sign up</h3>
// <label>
//   <input type="checkbox" /> Subscribe
// </label>
// <br/>
// <button>Submit</button>

await expect(page.getByRole('heading', { name: 'Sign up' })).toBeVisible();

await page.getByRole('checkbox', { name: 'Subscribe' }).check();

await page.getByRole('button', { name: /submit/i }).click();


//=======================================================

// page.getByText() to locate by text content.

<span>Welcome, John</span>
//You can locate the element by the text it contains:
await expect(page.getByText('Welcome, John')).toBeVisible();

//Set an exact match:
await expect(page.getByText('Welcome, John', { exact: true })).toBeVisible();
//Match with a regular expression:
await expect(page.getByText(/welcome, [A-Za-z]+$/i)).toBeVisible();


//====================================================================
// page.getByLabel() to locate a form control by associated label's text.

 <label>Password <input type="password" /></label>
await page.getByLabel('Password').fill('secret');





// ==========================================
// page.getByPlaceholder() to locate an input by placeholder.

<input type="email" placeholder="name@example.com" />

await page
    .getByPlaceholder('name@example.com')
    .fill('playwright@microsoft.com');

//===============================================

// page.getByAltText() to locate an element, usually image, by its text alternative.

<img alt="playwright logo" src="/img/playwright-logo.svg" width="100" />
await page.getByAltText('playwright logo').click();

//===================================


// page.getByTitle() to locate an element by its title attribute.

<span title='Issues count'>25 issues</span>

await expect(page.getByTitle('Issues count')).toHaveText('25 issues');

//============================================================
    
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
<button data-testid="directions">Itinéraire</button>
await page.getByTestId('directions').click();