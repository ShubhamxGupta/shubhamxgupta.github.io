import {ImageResponse} from "next/og";
import {caseStudies} from "@/data/caseStudies";
import {writings} from "@/data/writings";

// Share images, drawn at build time. A real file name keeps the image type right on GitHub Pages,
// which Next's own opengraph-image files don't in a static export.
export const dynamic = "force-static";
export const dynamicParams = false;

const CARDS = [
    ...writings.map(({id, title}) => ({file: `${id}.png`, title, kind: "Article"})),
    ...caseStudies.map(({id, title}) => ({file: `${id}.png`, title, kind: "Case study"})),
];

export function generateStaticParams() {
    return CARDS.map(({file}) => ({file}));
}

export async function GET(_request: Request, {params}: {params: Promise<{file: string}>}) {
    const {file} = await params;
    const card = CARDS.find((item) => item.file === file)!;

    return new ImageResponse(
        (
            <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0c0a09", color: "#fafaf9", padding: 80}}>
                <div style={{display: "flex", fontSize: 32, color: "#818cf8"}}>{card.kind}</div>
                <div style={{display: "flex", fontSize: 68, lineHeight: 1.15, letterSpacing: -2}}>{card.title}</div>
                <div style={{display: "flex", justifyContent: "space-between", fontSize: 30, color: "#b5afaa", borderTop: "4px solid #6366f1", paddingTop: 32}}>
                    <span>Shubham Gupta</span>
                    <span>shubhamxgupta.github.io</span>
                </div>
            </div>
        ),
        {width: 1200, height: 630},
    );
}
