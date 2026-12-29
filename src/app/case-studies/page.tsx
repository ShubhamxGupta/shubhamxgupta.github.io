import CaseStudyGrid from "@/components/case-studies/CaseStudyGrid";
import PageHeader from "@/components/ui/PageHeader";
import {pageMetadata} from "@/lib/metadata";

const intro = "How I approached larger pieces of work: the problem, the constraints, the design, and the trade-offs that came with it.";

export const metadata = pageMetadata({title: "Case Studies", description: intro, path: "/case-studies"});

export default function CaseStudiesPage() {
    return (
        <div className="mx-auto max-w-5xl px-6 pt-24 pb-24">
            <PageHeader title="Case Studies" intro={intro} />
            <CaseStudyGrid headingLevel="h2" />
        </div>
    );
}
