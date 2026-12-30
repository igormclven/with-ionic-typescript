import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3105",
    trace: "on-first-retry",
    colorScheme: "light",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], colorScheme: "light" },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"], colorScheme: "light" },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"], colorScheme: "light" },
    },
  ],
  webServer: {
    command: "npm run build && npm start -- --hostname 127.0.0.1 --port 3105",
    url: "http://127.0.0.1:3105",
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
