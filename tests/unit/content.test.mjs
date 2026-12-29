import {test} from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {caseStudies} from "../../src/data/caseStudies.ts";
import {experienceData} from "../../src/data/experience.ts";
import {projectsData} from "../../src/data/projects.ts";
import {writings} from "../../src/data/writings.ts";

const inPublic = (path) => fs.existsSync(`public${path}`);

test("every image and local link in the content exists", () => {
    const paths = [
        ...projectsData.flatMap((project) => [project.image, project.link]),
        ...writings.map((post) => post.coverImage),
        ...experienceData.map((item) => item.logo),
    ].filter((path) => path.startsWith("/"));
    assert.deepEqual(paths.filter((path) => !inPublic(path)), []);
});

test("no published image is heavier than 300 KB", () => {
    const heavy = fs
        .readdirSync("public/images", {recursive: true, withFileTypes: true})
        .filter((file) => file.isFile() && fs.statSync(`${file.parentPath}/${file.name}`).size > 300_000);
    assert.deepEqual(heavy.map((file) => file.name), []);
});

test("ids are unique and URL-safe", () => {
    for (const list of [caseStudies, projectsData, writings, experienceData]) {
        const ids = list.map((item) => item.id);
        assert.equal(new Set(ids).size, ids.length);
        for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
    }
});

test("article dates parse, and articles do not repeat their title", () => {
    for (const post of writings) {
        assert.ok(Number.isFinite(Date.parse(post.date)), post.id);
        assert.doesNotMatch(post.content, /^# /m, post.id);
    }
});

test("projects claim only the technology they use", () => {
    const source = (link) => {
        const folder = `public${link.slice(0, link.lastIndexOf("/"))}`;
        return fs.readdirSync(folder).map((file) => fs.readFileSync(`${folder}/${file}`, "utf8")).join("\n");
    };
    const evidence = {"Three.js": /THREE\./, "Canvas API": /getContext\(/, "Matter.js": /Matter\./};
    for (const project of projectsData.filter((item) => item.link.startsWith("/"))) {
        for (const tech of project.techStack) {
            if (evidence[tech]) assert.match(source(project.link), evidence[tech], `${project.id}: ${tech}`);
        }
    }
});

test("the Samsung dates agree, and finished jobs are not described as current", () => {
    const samsung = experienceData.find((item) => item.id === "samsung");
    const study = caseStudies.find((item) => item.id === "xml-to-compose-migration");
    assert.equal(samsung.period, study.timeline);
    for (const job of experienceData.filter((item) => item.type === "work" && !item.active)) {
        const text = [job.description, ...job.achievements].join(" ");
        assert.doesNotMatch(text, /\b(Working|Developing|Leading|Conducting|Engineering a)\b/, job.id);
    }
});

test("known typos stay fixed", () => {
    const text = JSON.stringify([caseStudies, experienceData, projectsData, writings]);
    assert.doesNotMatch(text, /mechanisim|solutions codes/);
});
