import { defineConfig, devices } from '@playwright/test';

const USE_MOCK = !process.env.BASE_URL;

export default defineConfig({
  testDir: './tests/specs',
  fullyParallel: false,
  retries: 1,
  workers: 1,
  timeout: 60000,
  expect: { timeout: 15000 },

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  // Auto-start the mock server when no BASE_URL is set
  webServer: USE_MOCK
    ? {
        command: 'node mock-server.js',
        url: 'http://localhost:3000/en/',
        reuseExistingServer: true,
        timeout: 10000,
      }
    : undefined,

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    headless: true,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
