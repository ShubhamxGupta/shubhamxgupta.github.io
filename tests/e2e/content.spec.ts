import {expect, test} from "@playwright/test";
import {projectsData} from "../../src/data/projects";
import leetcode from "../../src/data/leetcode.json" with {type: "json"};

test("home leads with experience and the case study, before skills", async ({page}) => {
    await page.goto("/");
    const ids = await page.locator("main section[id]").evaluateAll((sections) => sections.map((s) => s.id));
    expect(ids.indexOf("resume")).toBeLessThan(ids.indexOf("skills"));
    expect(ids.indexOf("case-studies")).toBeLessThan(ids.indexOf("skills"));
});

test("every project is visible with its problem and outcome", async ({page, request}) => {
    await page.goto("/");
    const section = page.locator("#projects");
    for (const project of projectsData) {
        await expect(section.getByRole("heading", {name: project.title})).toBeVisible();
        await expect(section.getByText(project.problem!)).toBeVisible();
        await expect(section.getByText(project.outcome!)).toBeVisible();
        if (project.link.startsWith("/")) expect((await request.get(project.link)).status()).toBe(200);
    }
});

test("LeetCode numbers all come from the same data, with a heatmap", async ({page}) => {
    await page.goto("/");
    await expect(page.locator("#home")).toContainText(leetcode.contest.rating.toLocaleString("en-US"));
    const skills = page.locator("#skills");
    await expect(skills).toContainText(String(leetcode.totalSolved));
    await expect(skills.getByRole("img", {name: /submissions/i})).toBeVisible();
    const activeCells = skills.locator("[data-level]:not([data-level='0'])");
    expect(await activeCells.count()).toBe(Object.keys(leetcode.calendar.days).length);
});

test("status claims do not contradict each other", async ({page}) => {
    await page.goto("/");
    await expect(page.locator("body")).toContainText("Incoming Software Engineer");
    await expect(page.locator("body")).not.toContainText("Available for Engineering Roles");
    await expect(page.locator("body")).not.toContainText("7014");
});

test("case studies render their formatting", async ({page}) => {
    await page.goto("/case-studies/xml-to-compose-migration");
    await expect(page.locator("main")).not.toContainText("**");
    await expect(page.locator("main strong", {hasText: "Stage 1"})).toBeVisible();
});

test("the writing filter narrows the list", async ({page}) => {
    await page.goto("/writing", {waitUntil: "networkidle"});
    const articles = page.locator('main a[href^="/writing/"]');
    await expect(articles).toHaveCount(4);
    await page.getByRole("button", {name: "Kotlin", exact: true}).click();
    await expect(articles).toHaveCount(1);
    await expect(page.getByRole("button", {name: "Kotlin", exact: true})).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", {name: "All", exact: true}).click();
    await expect(articles).toHaveCount(4);
});

test.describe("articles", () => {
    test("highlight code, and show unlabelled blocks and the diagram properly", async ({page}) => {
        await page.goto("/writing/ast-migration-tooling");
        const colours = await page.locator("pre span[style*=color]").evaluateAll((spans) => new Set(spans.map((s) => getComputedStyle(s).color)).size);
        expect(colours).toBeGreaterThan(3);
        await expect(page.locator("main")).not.toContainText("graph LR");
        await expect(page.getByRole("list", {name: "Pipeline"}).getByRole("listitem")).toHaveCount(6);
        await page.goto("/writing/realtime-observability-distributed-systems");
        await expect(page.locator("pre", {hasText: "traceparent: 00-"})).toHaveCSS("white-space", "pre");
    });

    test("have one progress bar", async ({page}) => {
        await page.goto("/writing/ast-migration-tooling");
        await expect(page.locator(".scroll-progress")).toHaveCount(1);
    });

    test("copy code and links", async ({page, context}) => {
        await context.grantPermissions(["clipboard-read", "clipboard-write"]);
        await page.goto("/writing/ast-migration-tooling", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: "Copy code"}).first().click();
        expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("class SecurityAuditVisitor");
        await page.getByRole("button", {name: "Copy link"}).click();
        await expect(page.getByRole("button", {name: "Copied"})).toHaveCount(2);
        expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
    });

    test("do not claim a copy that failed", async ({page}) => {
        await page.addInitScript(() => {
            Object.defineProperty(navigator, "clipboard", {value: {writeText: () => Promise.reject(new Error("blocked"))}});
        });
        await page.goto("/writing/ast-migration-tooling", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: "Copy link"}).click();
        await expect(page.getByRole("button", {name: "Copy failed"})).toBeVisible();
    });
});

test.describe("contact form", () => {
    // Every test stubs EmailJS, so no real email is sent
    const fill = async (page: import("@playwright/test").Page) => {
        await page.locator("form").getByLabel("Name").fill("Test");
        await page.locator("form").getByLabel("Email").fill("test@example.com");
        await page.locator("form").getByLabel("Subject").fill("Hello");
        await page.locator("form").getByLabel("Message").fill("A message");
    };

    test("announces what is missing", async ({page}) => {
        await page.route("**/api.emailjs.com/**", (route) => route.abort());
        await page.goto("/", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: "Send message"}).click();
        const email = page.locator("form").getByLabel("Email");
        await expect(email).toHaveAttribute("aria-invalid", "true");
        await expect(email).toHaveAccessibleDescription("Email is required");
        await expect(page.locator("form [role=alert]", {hasText: "required"})).toHaveCount(4);
    });

    test("reports success and clears the form", async ({page}) => {
        await page.route("**/api.emailjs.com/**", (route) => route.fulfill({status: 200, body: "OK", headers: {"access-control-allow-origin": "*"}}));
        await page.goto("/", {waitUntil: "networkidle"});
        await fill(page);
        await page.getByRole("button", {name: "Send message"}).click();
        await expect(page.getByRole("button", {name: "Message sent"})).toBeVisible();
        await expect(page.locator("form").getByLabel("Message")).toHaveValue("");
    });

    test("reports a failure, keeps the text and offers email", async ({page}) => {
        await page.route("**/api.emailjs.com/**", (route) => route.fulfill({status: 500, body: "no", headers: {"access-control-allow-origin": "*"}}));
        await page.goto("/", {waitUntil: "networkidle"});
        await fill(page);
        await page.getByRole("button", {name: "Send message"}).click();
        await expect(page.locator("form").getByRole("alert").filter({hasText: "couldn't be sent"})).toBeVisible();
        await expect(page.locator("form").getByLabel("Message")).toHaveValue("A message");
        await expect(page.getByRole("button", {name: "Try again"})).toBeEnabled();
    });
});
