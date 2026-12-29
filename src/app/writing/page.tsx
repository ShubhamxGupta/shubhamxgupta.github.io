import {pageMetadata} from "@/lib/metadata";
import WritingList from "./WritingList";

export const metadata = pageMetadata({
    title: "Essays & Technical Notes",
    description:
        "In-depth articles on machine learning systems design, low-latency telemetry, AST transformation tooling, and distributed software engineering.",
    path: "/writing",
});

export default function WritingPage() {
    return <WritingList />;
}
