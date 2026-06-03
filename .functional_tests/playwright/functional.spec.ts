import { test, expect } from '@playwright/test';

const baseUrl = process.env.BASE_URL || 'http://localhost:56425';

test('UI route / loads', async ({ page }) => {
  await page.goto(`${baseUrl}/`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /admin_login loads', async ({ page }) => {
  await page.goto(`${baseUrl}/admin_login`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /allcss loads', async ({ page }) => {
  await page.goto(`${baseUrl}/allcss`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /change_password loads', async ({ page }) => {
  await page.goto(`${baseUrl}/change_password`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /comment loads', async ({ page }) => {
  await page.goto(`${baseUrl}/comment`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor loads', async ({ page }) => {
  await page.goto(`${baseUrl}/doctor`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /doctor_login loads', async ({ page }) => {
  await page.goto(`${baseUrl}/doctor_login`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /edit_doctor loads', async ({ page }) => {
  await page.goto(`${baseUrl}/edit_doctor`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /edit_profile loads', async ({ page }) => {
  await page.goto(`${baseUrl}/edit_profile`);
  await expect(page.locator('body')).toBeVisible();
});
test('UI route /footer loads', async ({ page }) => {
  await page.goto(`${baseUrl}/footer`);
  await expect(page.locator('body')).toBeVisible();
});
