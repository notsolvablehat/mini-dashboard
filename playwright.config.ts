import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 20_000,
  retries: 1,

  use: {
    baseURL: 'http://localhost:5101',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  // Spin up a local HTTP server pointing at the HTML consumer directory.
  // reuseExistingServer lets devs keep their own `serve` running without conflict.
  webServer: {
    command: 'npx serve ../html-plus-react-components -p 5101 --no-clipboard',
    url: 'http://localhost:5101',
    reuseExistingServer: true,
    timeout: 15_000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
