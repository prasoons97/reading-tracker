import { defineConfig, devices } from "@playwright/test";

// A separate port, so the tests don't collide with your own dev servers.
const PORT = "3100";
const baseURL = `http://localhost:${PORT}`;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chrome",
      // Uses the installed Google Chrome, so no browser download is needed.
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
  ],
  // Tests the real build: run "npm run build" first.
  webServer: {
    command: "npm run start --workspace=backend",
    url: `${baseURL}/api/health`,
    env: { PORT },
    reuseExistingServer: false,
  },
});
