// Serves ./out the way GitHub Pages does: clean URLs and 404.html.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("out");
const PORT = Number(process.env.PORT ?? 4173);
const TYPES = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
    ".txt": "text/plain", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png",
    ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2",
    ".pdf": "application/pdf", ".webmanifest": "application/manifest+json",
};
const isFile = (file) => fs.statSync(file, {throwIfNoEntry: false})?.isFile();

http.createServer((request, response) => {
    const {pathname} = new URL(request.url, "http://localhost");
    const target = path.join(ROOT, decodeURIComponent(pathname));
    if (!target.startsWith(ROOT)) return response.writeHead(403).end();
    // On Windows, Next nests prefetch files in folders instead of joining the name with dots
    const nested = target.replace(/__next\.(.+)\.txt$/, (_, name) => `__next.${name.replaceAll(".", path.sep)}.txt`);
    const file = [target, `${target}.html`, path.join(target, "index.html"), nested].find(isFile);
    response.writeHead(file ? 200 : 404, {"Content-Type": TYPES[path.extname(file ?? "404.html")] ?? "application/octet-stream"});
    fs.createReadStream(file ?? path.join(ROOT, "404.html")).pipe(response);
}).listen(PORT, () => console.log(`Serving out/ on http://localhost:${PORT}`));
