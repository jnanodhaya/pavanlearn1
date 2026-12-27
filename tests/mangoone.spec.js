import { test, expect } from '@playwright/test';
import { Mango } from '../pages/mangoone.js';

test('login with valid credentials', async ({ page }) => {
    const mango = new Mango(page);

    await mango.gotoLoginPage();
    await mango.login('Admin', 'admin123');

    await expect(page).toHaveURL(/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
