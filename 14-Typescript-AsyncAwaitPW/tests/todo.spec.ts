import { test, expect } from '@playwright/test';

test('1 test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Buy Bread');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Buy Milk');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'Buy Milk' }).getByLabel('Toggle Todo').check();
  await expect(page.getByText('Buy Milk')).toBeVisible();
  await expect(page.locator('body')).toContainText('Buy Milk');
});