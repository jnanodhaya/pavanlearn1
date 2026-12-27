import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  practiceFormData: async ({}, use) => {
    await use({
      name: 'Jnanodhaya',
      email: 'abc@gmail.com',
      phone: '7676139',
      address: 'am ok',
    });
  },

  practicePage: async ({ page }, use) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await use(page);
  },
});

export { expect };
