import { test, expect } from '@playwright/test';
import { mockApis, gotoAndWait, MOCK_USER } from './helpers';

test.describe('Settings Page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApis(page);
    await gotoAndWait(page);
    await page.locator('text=Settings').click();
    await expect(page.locator('h1:has-text("Settings")')).toBeVisible();
  });

  test('renders the Appearance section', async ({ page }) => {
    await expect(page.locator('text=Appearance')).toBeVisible();
    await expect(page.locator('#theme-dark-btn')).toBeVisible();
    await expect(page.locator('#theme-light-btn')).toBeVisible();
  });

  test('"Dark" button is active by default (has indigo highlight class)', async ({ page }) => {
    // The active theme button gets a border-indigo-500/60 class — check via attribute
    const darkBtnClasses = await page.locator('#theme-dark-btn').getAttribute('class');
    expect(darkBtnClasses).toContain('indigo');
  });

  test('clicking "Light" button gives the light button an active indigo class', async ({ page }) => {
    await page.locator('#theme-light-btn').click();
    await page.waitForTimeout(200);

    const lightBtnClasses = await page.locator('#theme-light-btn').getAttribute('class');
    expect(lightBtnClasses).toContain('indigo');

    // Dark button should no longer be active
    const darkBtnClasses = await page.locator('#theme-dark-btn').getAttribute('class');
    expect(darkBtnClasses).not.toContain('indigo');
  });

  test('switching back to dark mode makes dark button active again', async ({ page }) => {
    await page.locator('#theme-light-btn').click();
    await page.waitForTimeout(200);
    await page.locator('#theme-dark-btn').click();
    await page.waitForTimeout(200);

    const darkBtnClasses = await page.locator('#theme-dark-btn').getAttribute('class');
    expect(darkBtnClasses).toContain('indigo');

    const lightBtnClasses = await page.locator('#theme-light-btn').getAttribute('class');
    expect(lightBtnClasses).not.toContain('indigo');
  });

  test('Profile section shows user data from Redux store', async ({ page }) => {
    await expect(page.locator('text=Profile')).toBeVisible();
    // Use getByRole('main') to scope to the page content, not the header
    const main = page.getByRole('main');
    await expect(main.getByText(MOCK_USER.name)).toBeVisible({ timeout: 8_000 });
    await expect(main.getByText(`@${MOCK_USER.username}`)).toBeVisible();
    await expect(main.getByText(MOCK_USER.email)).toBeVisible();
    await expect(main.getByText(MOCK_USER.company.name)).toBeVisible();
    await expect(main.getByText(MOCK_USER.address.city)).toBeVisible();
  });

  test('theme toggle button in header syncs with settings page', async ({ page }) => {
    // Click the sun/moon toggle in the Header — should switch to light
    await page.locator('#theme-toggle-btn').click();
    await page.waitForTimeout(200);

    // The light button should now be active
    const lightBtnClasses = await page.locator('#theme-light-btn').getAttribute('class');
    expect(lightBtnClasses).toContain('indigo');
  });
});
