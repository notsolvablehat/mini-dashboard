import { test, expect } from '@playwright/test';
import { mockApis, gotoAndWait } from './helpers';

test.describe('Sidebar Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await mockApis(page);
    await gotoAndWait(page);
  });

  test('sidebar brand "MiniDash" is visible', async ({ page }) => {
    await expect(page.locator('text=MiniDash')).toBeVisible();
  });

  test('all four nav links are present', async ({ page }) => {
    // Use the nav role to scope locators and avoid matching page headings
    await expect(page.getByRole('navigation').getByText('Overview')).toBeVisible();
    await expect(page.getByRole('navigation').getByText('Analytics')).toBeVisible();
    await expect(page.getByRole('navigation').getByText('Notifications')).toBeVisible();
    await expect(page.getByRole('navigation').getByText('Settings')).toBeVisible();
  });

  test('clicking Analytics navigates and updates header title', async ({ page }) => {
    await page.locator('text=Analytics').click();
    await expect(page.locator('h1:has-text("Analytics")')).toBeVisible();
    await expect(page.locator('text=Detailed breakdown')).toBeVisible();
  });

  test('clicking Notifications navigates and updates header title', async ({ page }) => {
    await page.locator('text=Notifications').click();
    await expect(page.locator('h1:has-text("Notifications")')).toBeVisible();
  });

  test('clicking Settings navigates and updates header title', async ({ page }) => {
    await page.locator('text=Settings').click();
    await expect(page.locator('h1:has-text("Settings")')).toBeVisible();
  });

  test('clicking Overview nav link returns to overview', async ({ page }) => {
    // Navigate away first
    await page.locator('text=Settings').click();
    await expect(page.locator('h1:has-text("Settings")')).toBeVisible();

    // Come back
    await page.locator('text=Overview').click();
    await expect(page.locator('h1:has-text("Overview")')).toBeVisible();
    await expect(page.locator('text=Dashboard Overview')).toBeVisible();
  });

  test('sidebar collapse button hides nav labels', async ({ page }) => {
    // Labels are visible initially
    await expect(page.locator('text=Analytics')).toBeVisible();

    // Click collapse
    await page.locator('#sidebar-collapse-btn').click();

    // Text labels disappear (sidebar is icon-only)
    await expect(page.locator('text=Analytics')).not.toBeVisible();
    await expect(page.locator('text=MiniDash')).not.toBeVisible();
  });

  test('sidebar re-expands after second collapse click', async ({ page }) => {
    await page.locator('#sidebar-collapse-btn').click();
    await expect(page.locator('text=Analytics')).not.toBeVisible();

    await page.locator('#sidebar-collapse-btn').click();
    await expect(page.locator('text=Analytics')).toBeVisible();
  });
});
