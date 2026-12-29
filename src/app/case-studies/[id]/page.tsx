import {caseStudies} from "@/data/caseStudies";
import {pageMetadata} from "@/lib/metadata";
import {notFound} from "next/navigation";
import CaseStudyDetail from "./CaseStudyDetail";

export function generateStaticParams() {
    return caseStudies.map((study) => ({id: study.id}));
}

export async function generateMetadata({params}: Readonly<{params: Promise<{id: string}>}>) {
    const {id} = await params;
    const study = caseStudies.find((item) => item.id === id);
    return study && pageMetadata({title: study.title, description: study.description, path: `/case-studies/${id}`});
}

export default async function CaseStudyDetailPage({params,}: Readonly<{
    params: Promise<{ id: string }>;
}>) {
    const {id} = await params;
    const study = caseStudies.find((item) => item.id === id);

    if (!study) {
        notFound();
    }

    return <CaseStudyDetail study={study} />;
}
