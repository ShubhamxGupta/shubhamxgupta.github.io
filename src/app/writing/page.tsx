import PageHeader from "@/components/ui/PageHeader";
import {pageMetadata} from "@/lib/metadata";
import {writings} from "@/data/writings";
import WritingList from "./WritingList";

const intro = "Articles on machine learning systems design, low-latency telemetry, AST transformation tooling and distributed software engineering.";

export const metadata = pageMetadata({title: "Essays & Technical Notes", description: intro, path: "/writing"});

export default function WritingPage() {
    return (
        <div className="mx-auto max-w-5xl px-6 pt-24 pb-24">
            <PageHeader title="Essays & Technical Notes" intro={intro} />
            {/* Leave the article text out of the data sent to the browser */}
            <WritingList posts={writings.map(({id, title, excerpt, date, readTime, tags, coverImage, featured}) => ({id, title, excerpt, date, readTime, tags, coverImage, featured}))} />
        </div>
    );
}
