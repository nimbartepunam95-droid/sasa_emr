import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://healthapp.yaksha.com/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('heading', { name: 'Danphe Emr' }).click();
  await page.locator('.l-c > .row').click();
  await page.getByRole('img', { name: 'Alternate Text' }).click();
  await page.locator('small').click();
  await page.locator('.col-sm-12.rem-me').click();
});