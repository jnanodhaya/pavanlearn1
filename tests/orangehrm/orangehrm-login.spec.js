import { test, expect } from '@playwright/test';
import { OrangeHRMLoginPage } from '../../pages/orangehrm/OrangeHRMLoginPage.js';
import { orangeHRMLoginData } from '../../test-data/orangehrm/loginData.js';

test('OrangeHRM login shows Dashboard', async ({ page }) => {
    const loginPage = new OrangeHRMLoginPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login(
        orangeHRMLoginData.username,
        orangeHRMLoginData.password
    );

    await expect(page).toHaveURL(/dashboard/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
