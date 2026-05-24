import { test, expect } from '@playwright/test';
import { mockApis, gotoAndWait, MOCK_COMMENTS } from './helpers';

test.describe('Notifications Page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApis(page);
    await gotoAndWait(page);
    // Navigate to Notifications
    await page.locator('text=Notifications').click();
    // Wait for the list to render
    await page.locator(`text=${MOCK_COMMENTS[0].name}`).waitFor({ timeout: 8_000 });
  });

  test('shows correct unread count in page subtitle', async ({ page }) => {
    const unread = MOCK_COMMENTS.length; // 3
    await expect(page.locator(`text=${unread} unread`)).toBeVisible();
  });

  test('renders all notification items', async ({ page }) => {
    for (const comment of MOCK_COMMENTS) {
      await expect(page.locator(`text=${comment.name}`)).toBeVisible();
    }
  });

  test('notification bell badge shows correct unread count', async ({ page }) => {
    // Bell badge in the Header should match MOCK_COMMENTS.length
    const badge = page.locator(`text=${MOCK_COMMENTS.length}`).first();
    await expect(badge).toBeVisible();
  });

  test('"Mark all read" button is visible when there are unread items', async ({ page }) => {
    await expect(page.locator('#mark-all-read-btn')).toBeVisible();
  });

  test('clicking "Mark all read" clears the unread count', async ({ page }) => {
    await page.locator('#mark-all-read-btn').click();

    // Subtitle changes to "All caught up!"
    await expect(page.locator('text=All caught up!')).toBeVisible();

    // The "Mark all read" button should disappear (no more unread)
    await expect(page.locator('#mark-all-read-btn')).not.toBeVisible();
  });

  test('clicking a notification item marks it as read (dot becomes grey)', async ({ page }) => {
    const firstItem = page.locator(`text=${MOCK_COMMENTS[0].name}`).first();
    await firstItem.click();

    // After clicking, unread count should decrease by 1
    const newCount = MOCK_COMMENTS.length - 1;
    if (newCount > 0) {
      await expect(page.locator(`text=${newCount} unread`)).toBeVisible();
    } else {
      await expect(page.locator('text=All caught up!')).toBeVisible();
    }
  });

  test('notification bell badge disappears after "Mark all read"', async ({ page }) => {
    // The bell button's aria-label encodes the count: "20 unread notifications"
    await expect(
      page.locator('#notification-bell-btn[aria-label*="unread"]')
    ).toBeVisible();

    await page.locator('#mark-all-read-btn').click();

    // After marking all read, unreadCount === 0, so badge span is removed
    // The bell button's aria-label changes to "0 unread notifications"
    await expect(
      page.locator('#notification-bell-btn[aria-label="0 unread notifications"]')
    ).toBeVisible({ timeout: 5_000 });
  });
});
