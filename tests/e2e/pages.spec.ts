import {expect, test} from "@playwright/test";
import {caseStudies} from "../../src/data/caseStudies";
import {writings} from "../../src/data/writings";

const PAGES = [
    "/", "/writing", "/case-studies", "/now",
    ...writings.map((post) => `/writing/${post.id}`),
    ...caseStudies.map((study) => `/case-studies/${study.id}`),
];

for (const path of PAGES) {
    test(`${path} loads cleanly with its own share details`, async ({page, request}) => {
        const problems: string[] = [];
        page.on("pageerror", (error) => problems.push(error.message));
        page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
        page.on("response", (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
        await page.goto(path, {waitUntil: "networkidle"});

        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://shubhamxgupta.github.io${path === "/" ? "" : path}`);
        await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
        expect(await page.locator("[node]").count(), "stray node attributes").toBe(0);

        const image = await page.locator('meta[property="og:image"]').first().getAttribute("content");
        const response = await request.get(new URL(image!).pathname);
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toMatch(/^image\/(png|jpeg)$/);
        expect(problems).toEqual([]);
    });
}

test("titles, descriptions and share images are unique", async ({request}) => {
    const heads = await Promise.all(PAGES.map(async (path) => {
        const html = await (await request.get(path)).text();
        return [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/, /property="og:image" content="(.*?)"/].map((re) => re.exec(html)?.[1]);
    }));
    expect(new Set(heads.map((head) => head[0])).size).toBe(PAGES.length);
    expect(new Set(heads.map((head) => head[1])).size).toBe(PAGES.length);
    const articles = heads.slice(4).map((head) => head[2]);
    expect(new Set(articles).size).toBe(articles.length);
});

test("nothing overflows sideways on a small phone", async ({page}) => {
    await page.setViewportSize({width: 360, height: 740});
    for (const path of PAGES) {
        await page.goto(path);
        const overflowing = await page.evaluate(() =>
            [...document.querySelectorAll("main *, footer *")]
                .filter((el) => {
                    const box = el.getBoundingClientRect();
                    const scrolls = el.closest(".overflow-x-auto, pre, [aria-hidden='true'], .sr-only");
                    return box.width > 0 && !scrolls && (box.right > innerWidth + 1 || box.left < -1);
                })
                .map((el) => `${el.tagName}.${el.className}`.slice(0, 80)),
        );
        expect(overflowing, path).toEqual([]);
    }
});

test("pages are readable without JavaScript", async ({browser}) => {
    const context = await browser.newContext({javaScriptEnabled: false});
    const page = await context.newPage();
    for (const path of PAGES) {
        await page.goto(path);
        await expect(page.locator("h1")).toBeVisible();
        await expect(page.locator("h1")).toHaveCSS("opacity", "1");
        expect(await page.locator('main [style*="opacity:0"]').count(), path).toBe(0);
    }
    await context.close();
});

test("reduced-motion settings stop page animations", async ({browser}) => {
    const context = await browser.newContext({reducedMotion: "reduce"});
    const page = await context.newPage();
    await page.goto("/");
    const moving = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.timeline instanceof DocumentTimeline).length);
    expect(moving).toBe(0);
    await context.close();
});

test("unknown pages show the 404 page", async ({page}) => {
    const response = await page.goto("/nope");
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle(/not found/i);
    await expect(page.locator("main").getByRole("link", {name: /home/i})).toBeVisible();
});

test("home loads under 600 KB of JavaScript", async ({page}) => {
    let bytes = 0;
    page.on("response", async (response) => {
        if (response.request().resourceType() === "script") bytes += (await response.body().catch(() => Buffer.alloc(0))).length;
    });
    await page.goto("/", {waitUntil: "networkidle"});
    expect(bytes).toBeGreaterThan(0);
    expect(bytes / 1024).toBeLessThan(600);
});

test("the RSS feed and sitemap list every article", async ({request}) => {
    const feed = await request.get("/feed.xml");
    expect(feed.status()).toBe(200);
    const [xml, sitemap] = [await feed.text(), await (await request.get("/sitemap.xml")).text()];
    for (const post of writings) {
        expect(xml).toContain(`https://shubhamxgupta.github.io/writing/${post.id}`);
        expect(sitemap).toContain(`/writing/${post.id}`);
    }
    expect((await (await request.get("/")).text())).toContain('type="application/rss+xml"');
});
