import type { Page, Route } from '@playwright/test';

// ---------------------------------------------------------------------------
// Mock API data — small, predictable datasets for reliable assertions
// ---------------------------------------------------------------------------

export const MOCK_USER = {
  id: 1,
  name: 'Jane Doe',
  username: 'janedoe',
  email: 'jane@example.com',
  phone: '555-0100',
  website: 'example.com',
  company: { name: 'Acme Corp', catchPhrase: 'Making things better' },
  address: { city: 'Springfield', street: '742 Evergreen Terrace' },
};

export const MOCK_TODOS = [
  { id: 1, userId: 1, title: 'Write unit tests', completed: true },
  { id: 2, userId: 1, title: 'Deploy to production', completed: true },
  { id: 3, userId: 1, title: 'Review pull request', completed: true },
  { id: 4, userId: 2, title: 'Fix critical bug', completed: false },
  { id: 5, userId: 2, title: 'Update documentation', completed: false },
];

export const MOCK_POSTS = [
  { id: 1, userId: 1, title: 'First Post Title Here', body: 'Some body text' },
  { id: 2, userId: 1, title: 'Second Post About Work', body: 'More body text' },
  { id: 3, userId: 2, title: 'Third Post From User Two', body: 'Even more text' },
];

export const MOCK_COMMENTS = [
  { id: 1, postId: 1, name: 'Alice Smith',    email: 'alice@example.com',  body: 'Great article!' },
  { id: 2, postId: 1, name: 'Bob Johnson',    email: 'bob@example.com',    body: 'Very helpful.' },
  { id: 3, postId: 1, name: 'Carol Williams', email: 'carol@example.com',  body: 'Nice read.' },
];

// ---------------------------------------------------------------------------
// Setup helpers
// ---------------------------------------------------------------------------

/**
 * Intercepts all JSONPlaceholder API calls and returns mock data.
 * Must be called BEFORE page.goto().
 */
export async function mockApis(page: Page) {
  const base = 'https://jsonplaceholder.typicode.com';

  await page.route(`${base}/users/*`, (route: Route) =>
    route.fulfill({ json: MOCK_USER })
  );
  await page.route(`${base}/todos`, (route: Route) =>
    route.fulfill({ json: MOCK_TODOS })
  );
  await page.route(`${base}/posts`, (route: Route) =>
    route.fulfill({ json: MOCK_POSTS })
  );
  await page.route(`${base}/comments*`, (route: Route) =>
    route.fulfill({ json: MOCK_COMMENTS })
  );
}

/**
 * Navigates to the dashboard page and waits until the Web Component is
 * mounted and the sidebar brand is visible (signals React has rendered).
 */
export async function gotoAndWait(page: Page) {
  await page.goto('/mini-dashboard.html');
  // The brand "MiniDash" appears as soon as the Shadow DOM is painted
  await page.locator('text=MiniDash').waitFor({ timeout: 15_000 });
}

/**
 * Waits for the metric cards section to be populated (API data resolved).
 */
export async function waitForData(page: Page) {
  await page.locator('text=Total Tasks').waitFor({ timeout: 10_000 });
}
