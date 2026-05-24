import { test, expect } from '@playwright/test';
import { mockApis, gotoAndWait, waitForData, MOCK_TODOS, MOCK_POSTS } from './helpers';

test.describe('Overview Page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApis(page);
    await gotoAndWait(page);
    await waitForData(page);
  });

  test('renders all four metric cards', async ({ page }) => {
    await expect(page.locator('text=Total Tasks')).toBeVisible();
    await expect(page.locator('text=Completed')).toBeVisible();
    await expect(page.locator('text=Pending')).toBeVisible();
    await expect(page.locator('text=Posts')).toBeVisible();
  });

  test('metric card values match mocked API data', async ({ page }) => {
    const total     = MOCK_TODOS.length;                              // 5
    const completed = MOCK_TODOS.filter(t => t.completed).length;    // 3
    const pending   = MOCK_TODOS.filter(t => !t.completed).length;   // 2
    const posts     = MOCK_POSTS.length;                              // 3

    await expect(page.locator(`text=${total}`).first()).toBeVisible();
    await expect(page.locator(`text=${completed}`).first()).toBeVisible();
    await expect(page.locator(`text=${pending}`).first()).toBeVisible();
    await expect(page.locator(`text=${posts}`).first()).toBeVisible();
  });

  test('renders "Recent Activity" section heading', async ({ page }) => {
    await expect(page.locator('text=Recent Activity')).toBeVisible();
  });

  test('activity feed shows post titles from API', async ({ page }) => {
    // The first post title should appear in the feed
    await expect(
      page.locator(`text=${MOCK_POSTS[0].title}`.toLowerCase())
    ).toBeVisible({ timeout: 8_000 });
  });

  test('user name and company appear in the header', async ({ page }) => {
    await expect(page.locator('text=Jane Doe')).toBeVisible({ timeout: 8_000 });
    await expect(page.locator('text=Acme Corp')).toBeVisible();
  });

  test('header shows "Overview" as the page title', async ({ page }) => {
    // The h1 in the Header component shows the current route label
    await expect(page.locator('h1:has-text("Overview")')).toBeVisible();
  });
});
