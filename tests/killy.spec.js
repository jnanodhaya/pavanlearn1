import { test, expect } from '@playwright/test';
import { lilly } from '../pages/lilly.js';


test('Valid credentials lilly', async ({ page }) => {
   
const login= new lilly(page);
await login.gotoLoginPage();
await login.login('Admin','admin123');
await login.userButton();

 await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

});