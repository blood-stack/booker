import { defineConfig, devices } from "@playwright/test";

const port = 31971;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL },
  projects: [
    { name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "mobile-webkit", use: devices["iPhone 13"] },
  ],
  webServer: {
    command: `pnpm start --host 127.0.0.1 --strict-port --port ${port}`,
    port,
    env: { DATABASE_URL: "", GITHUB_CLIENT_ID: "", GITHUB_CLIENT_SECRET: "" },
  },
});
