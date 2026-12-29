import {expect, test} from "@playwright/test";

test.describe("dock", () => {
    test("marks only the section in view", async ({page}) => {
        await page.goto("/");
        const active = page.getByRole("navigation", {name: "Main"}).locator('[aria-current]');
        await expect(active).toHaveCount(1);
        await expect(active).toHaveAccessibleName("Home");
        for (const [id, name] of [["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"]]) {
            await page.evaluate((target) => document.getElementById(target)!.scrollIntoView({behavior: "instant"}), id);
            await expect(active).toHaveCount(1);
            await expect(active).toHaveAccessibleName(name);
        }
    });

    test("marks the parent page on an article", async ({page}) => {
        await page.goto("/writing/ast-migration-tooling");
        await expect(page.getByRole("navigation", {name: "Main"}).locator("[aria-current]")).toHaveAccessibleName("Writing");
    });

    test("shows its tooltip on keyboard focus", async ({page}) => {
        await page.goto("/");
        const link = page.getByRole("navigation", {name: "Main"}).getByRole("link", {name: "Writing"});
        await page.keyboard.press("Tab");
        await link.focus();
        await expect(link.locator("[data-tooltip]")).toHaveCSS("opacity", "1");
    });

    test("gets out of the way while scrolling down", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        const dock = page.getByRole("navigation", {name: "Main"});
        await page.mouse.move(700, 300);
        await page.mouse.wheel(0, 900);
        await expect(dock).not.toBeInViewport();
        await page.mouse.wheel(0, -200);
        await expect(dock).toBeInViewport({ratio: 1});
    });

    test("changes page and starts at the top", async ({page}) => {
        await page.goto("/");
        await page.evaluate(() => scrollTo({top: 2000, behavior: "instant"}));
        await page.getByRole("contentinfo").getByRole("link", {name: "Writing", exact: true}).click();
        await expect(page).toHaveURL(/\/writing$/);
        await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    });
});

test("the theme switch works and is remembered", async ({page}) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("button", {name: /theme/i}).first().click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test.describe("command menu", () => {
    test("opens with the keyboard, traps focus and closes with Escape", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        await page.keyboard.press("Control+k");
        const menu = page.getByRole("dialog", {name: "Command menu"});
        await expect(menu).toBeVisible();
        await expect(menu.getByRole("combobox")).toBeFocused();
        for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
        expect(await page.evaluate(() => !document.activeElement || document.activeElement === document.body || !!document.activeElement.closest("dialog"))).toBe(true);
        await page.keyboard.press("Escape");
        await expect(menu).toBeHidden();
    });

    test("shows items in normal case, filters and navigates", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: /search/i}).click();
        await expect(page.getByRole("option").first()).toHaveCSS("text-transform", "none");
        await page.keyboard.type("writing");
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/\/writing$/);
        await expect(page.getByRole("dialog")).toBeHidden();
    });
});

test.describe("mobile menu", () => {
    test.use({viewport: {width: 360, height: 740}});

    test("locks the page, marks one item and closes with Escape", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: "Open menu"}).click();
        const menu = page.getByRole("dialog", {name: "Menu"});
        await expect(menu).toBeVisible();
        await expect(menu.locator("[aria-current]")).toHaveCount(1);
        await page.mouse.move(180, 400);
        await page.mouse.wheel(0, 600);
        await page.waitForTimeout(200);
        expect(await page.evaluate(() => scrollY)).toBe(0);
        await page.keyboard.press("Escape");
        await expect(menu).toBeHidden();
    });

    test("goes to a page or a section and closes", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: "Open menu"}).click();
        await page.getByRole("dialog").getByRole("link", {name: "Projects"}).click();
        await expect(page.getByRole("dialog")).toBeHidden();
        await expect(page.locator("#projects")).toBeInViewport();
        await page.getByRole("button", {name: "Open menu"}).click();
        await page.getByRole("dialog").getByRole("link", {name: "Now"}).click();
        await expect(page).toHaveURL(/\/now$/);
        await expect(page.getByRole("dialog")).toBeHidden();
    });

    test("opens a terminal that fits the screen", async ({page}) => {
        await page.goto("/", {waitUntil: "networkidle"});
        await page.getByRole("button", {name: "Open menu"}).click();
        await page.getByRole("dialog").getByRole("button", {name: /terminal/i}).click();
        const terminal = page.getByRole("region", {name: "Terminal"});
        await expect(terminal).toBeInViewport({ratio: 1});
    });
});

test("the terminal runs commands and closes", async ({page}) => {
    await page.goto("/", {waitUntil: "networkidle"});
    await page.getByRole("button", {name: /terminal/i}).click();
    const terminal = page.getByRole("region", {name: "Terminal"});
    const run = async (command: string) => {
        await page.keyboard.type(command);
        await page.keyboard.press("Enter");
    };
    await expect(terminal.getByRole("textbox")).toBeFocused();
    await run("projects");
    await expect(terminal).toContainText("GiftBound");
    await run("nonsense");
    await expect(terminal).toContainText("Command not found: nonsense");
    await run("clear");
    await expect(terminal).not.toContainText("nonsense");
    await run("exit");
    await expect(terminal).toBeHidden();
});
