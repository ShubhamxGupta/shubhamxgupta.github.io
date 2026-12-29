import type {Metadata} from "next";

export const SITE_URL = "https://shubhamxgupta.github.io";

/** Title, description, canonical URL and share card for one page. */
export function pageMetadata({title, description, path, image = "/og.png", article = false}: {
    title: string;
    description: string;
    path: string;
    image?: string;
    article?: boolean;
}): Metadata {
    return {
        title,
        description,
        alternates: {canonical: path},
        openGraph: {
            title,
            description,
            url: path,
            siteName: "Shubham Gupta",
            type: article ? "article" : "website",
            images: [image],
        },
        twitter: {card: "summary_large_image", title, description, images: [image]},
    };
}
