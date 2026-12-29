import {writings} from "@/data/writings";
import {SITE_URL} from "@/lib/metadata";

export const dynamic = "force-static";

const escapeXml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function GET() {
    const items = writings
        .toSorted((a, b) => Date.parse(b.date) - Date.parse(a.date))
        .map((post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/writing/${post.id}</link>
      <guid>${SITE_URL}/writing/${post.id}</guid>
      <pubDate>${new Date(`${post.date} UTC`).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`);

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Shubham Gupta: Essays &amp; Technical Notes</title>
    <link>${SITE_URL}/writing</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Articles on machine learning systems, telemetry and developer tools.</description>
    <language>en</language>${items.join("")}
  </channel>
</rss>
`;
    return new Response(xml, {headers: {"Content-Type": "application/rss+xml"}});
}
