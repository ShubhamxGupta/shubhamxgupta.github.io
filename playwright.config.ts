import {defineConfig} from "@playwright/test";

// Tests run against the static export, so run `npm run build` first.
export default defineConfig({
    testDir: "tests/e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: 4,
    reporter: "list",
    use: {
        baseURL: "http://localhost:4173",
        channel: "chrome", // already installed on GitHub's runners
        viewport: {width: 1440, height: 900},
    },
    webServer: {
        command: "node tests/serve-out.mjs",
        url: "http://localhost:4173",
        reuseExistingServer: !process.env.CI,
    },
});
