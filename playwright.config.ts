import { defineConfig, devices } from '@playwright/test';

const deployed = process.env.PLAYWRIGHT_BASE_URL;
const preview = process.env.PLAYWRIGHT_PREVIEW_URL;
const local = 'http://127.0.0.1:4321';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  use: { baseURL: deployed || preview || local, trace: 'retain-on-failure' },
  webServer: deployed || preview ? undefined : {
    command: 'npm run dev',
    url: local,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
});
