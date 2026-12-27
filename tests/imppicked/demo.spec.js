import { test, expect } from '@playwright/test';

test('Alert with OK', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toContain('I am an alert box');
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Simple Alert' }).click();
});

test('Confirmation dialog with OK', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Confirmation Alert' }).click();
  await expect(page.locator('#demo')).toHaveText('You pressed OK!');
});

test('Prompt dialog', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('prompt');
    expect(dialog.defaultValue()).toBe('Harry Potter');
    await dialog.accept('John');
  });

  await page.getByRole('button', { name: 'Prompt Alert' }).click();
  await expect(page.locator('#demo')).toHaveText('Hello John! How are you today?');
});
