import { test, expect } from '@playwright/test';
import { Jackfruit } from '../pages/jackfruit.js';
import { orangeHrm } from '../test-data/loginData.js';

test('Valid credentials', async ({ page }) => {
    const jackfruit = new Jackfruit(page);

    await jackfruit.gotoLoginPage();
    await jackfruit.login(orangeHrm.username, orangeHrm.password);
    await expect(page).toHaveURL(/dashboard/);
});