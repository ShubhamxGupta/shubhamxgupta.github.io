import {expect, test} from "@playwright/test";

const DEMOS = [
    "/projects/wifi-card-generator/index.html",
    "/projects/hug-bunny-game/hug-bunny-game.html",
    "/projects/claw-machine/claw-machine.html",
    "/projects/the-cube/index.html",
];

for (const path of DEMOS) {
    test(`${path} starts without errors`, async ({page}) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto(path);
        await page.waitForTimeout(500);
        expect(errors).toEqual([]);
    });
}

test("the WiFi card never sends the password anywhere", async ({page, baseURL}) => {
    const external: string[] = [];
    page.on("request", (request) => !/^(data|blob):/.test(request.url()) && !request.url().startsWith(baseURL!) && external.push(request.url()));
    await page.goto("/projects/wifi-card-generator/index.html");
    const before = await page.locator("img").getAttribute("src");
    await page.getByLabel("Network name").fill("Home");
    await page.getByLabel("Password").fill("p#ss&word;1");
    await expect(page.locator("img")).not.toHaveAttribute("src", before!);
    expect(external).toEqual([]);
});

test("the claw machine ignores its buttons while they are locked", async ({page}) => {
    await page.goto("/projects/claw-machine/claw-machine.html");
    const horizontal = page.locator(".hori-btn");
    const vertical = page.locator(".vert-btn");
    await expect(horizontal).not.toHaveClass(/active/);
    await horizontal.dispatchEvent("mousedown");
    await horizontal.dispatchEvent("mouseup");
    await expect(vertical).not.toHaveClass(/active/);

    await expect(horizontal).toHaveClass(/active/, {timeout: 10_000});
    await horizontal.dispatchEvent("mousedown");
    await horizontal.dispatchEvent("mouseup");
    await expect(vertical).toHaveClass(/active/);
    await expect(horizontal).not.toHaveClass(/active/);
});
