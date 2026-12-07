import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  workers: 3,
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:3000',
    viewport: { width: 1920, height: 1080 },
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    },
  },
  webServer: {
    command: 'npm run dev -- --host 0.0.0.0 --port 3000 --strictPort',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
})
