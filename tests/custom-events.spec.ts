import { test, expect } from '@playwright/test';
import { mockApis, gotoAndWait } from './helpers';

/**
 * Custom Events tests — verifies that the Web Component correctly fires
 * CustomEvents that pierce the Shadow DOM and reach the host page.
 *
 * Strategy: use page.exposeFunction() to bridge DOM events into Node.js
 * event storage before navigating, then assert after interactions.
 */

// Helper: registers a listener on the host element for a given event name
// and collects payloads into a Node-side array via exposeFunction.
async function captureEvents(page: import('@playwright/test').Page, eventName: string) {
  const captured: unknown[] = [];

  await page.exposeFunction(`__capture_${eventName}`, (detail: unknown) => {
    captured.push(detail);
  });

  await page.addInitScript((name) => {
    window.addEventListener('DOMContentLoaded', () => {
      const el = document.getElementById('dashboard');
      if (!el) return;
      el.addEventListener(name, (e) => {
        (window as unknown as Record<string, Function>)[`__capture_${name}`]((e as CustomEvent).detail);
      });
    });
  }, eventName);

  return captured;
}

// ---------------------------------------------------------------------------

test.describe('CustomEvents — component-ready', () => {
  test('fires "component-ready" with { userId: "1" } after data loads', async ({ page }) => {
    await mockApis(page);
    const events = await captureEvents(page, 'component-ready');

    await page.goto('/mini-dashboard.html');
    await page.locator('text=MiniDash').waitFor({ timeout: 15_000 });
    // Give time for the thunk to resolve and fire the event
    await page.waitForTimeout(1_500);

    expect(events.length).toBeGreaterThanOrEqual(1);
    expect(events[0]).toMatchObject({ userId: '1' });
  });
});

// ---------------------------------------------------------------------------

test.describe('CustomEvents — navigation-changed', () => {
  test('fires with route="/" on initial load', async ({ page }) => {
    await mockApis(page);
    const routes = await captureEvents(page, 'navigation-changed');

    await page.goto('/mini-dashboard.html');
    await page.locator('text=MiniDash').waitFor({ timeout: 15_000 });
    await page.waitForTimeout(500);

    expect(routes.length).toBeGreaterThanOrEqual(1);
    expect((routes[0] as { route: string }).route).toBe('/');
  });

  test('fires with correct routes when navigating between pages', async ({ page }) => {
    await mockApis(page);
    const routes = await captureEvents(page, 'navigation-changed');

    await page.goto('/mini-dashboard.html');
    await page.locator('text=MiniDash').waitFor({ timeout: 15_000 });

    await page.locator('text=Analytics').click();
    await page.waitForTimeout(300);

    await page.locator('text=Settings').click();
    await page.waitForTimeout(300);

    const routeValues = routes.map((e) => (e as { route: string }).route);
    expect(routeValues).toContain('/analytics');
    expect(routeValues).toContain('/settings');
  });
});

// ---------------------------------------------------------------------------

test.describe('CustomEvents — logout-requested', () => {
  test('fires when logout button is clicked', async ({ page }) => {
    await mockApis(page);
    const events = await captureEvents(page, 'logout-requested');

    await gotoAndWait(page);

    await page.locator('#logout-btn').click();
    await page.waitForTimeout(300);

    expect(events.length).toBeGreaterThanOrEqual(1);
  });

  test('logout event detail contains no sensitive user data', async ({ page }) => {
    await mockApis(page);
    const events = await captureEvents(page, 'logout-requested');

    await gotoAndWait(page);
    await page.locator('#logout-btn').click();
    await page.waitForTimeout(300);

    expect(events.length).toBeGreaterThanOrEqual(1);
    // detail should be an empty object {}
    const detail = events[0] as Record<string, unknown>;
    expect(Object.keys(detail)).toHaveLength(0);
  });
});
