import type {MetadataRoute} from "next";
import {caseStudies} from "@/data/caseStudies";
import {writings} from "@/data/writings";
import {SITE_URL} from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...["", "/case-studies", "/writing", "/now"].map((path) => ({url: SITE_URL + path})),
        ...caseStudies.map((study) => ({url: `${SITE_URL}/case-studies/${study.id}`})),
        ...writings.map((post) => ({url: `${SITE_URL}/writing/${post.id}`, lastModified: new Date(post.date)})),
    ];
}
