import { test, expect } from './fixtures/best.fixture.js';

test('Soft', async ({ practicePage, practiceFormData }) => {
  await practicePage.getByPlaceholder('Enter Name').fill(practiceFormData.name);
  await practicePage.getByPlaceholder('Enter EMail').fill(practiceFormData.email);
  await practicePage.locator('#phone').fill(practiceFormData.phone);
  await practicePage.locator('#textarea').fill(practiceFormData.address);

  const maleInput = practicePage.locator('#male');
  await maleInput.click();
  await expect(maleInput).toBeChecked();
});

