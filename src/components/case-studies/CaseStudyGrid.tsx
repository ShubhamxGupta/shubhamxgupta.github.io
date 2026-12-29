import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {caseStudies} from "@/data/caseStudies";

export default function CaseStudyGrid({headingLevel: Heading}: Readonly<{headingLevel: "h2" | "h3"}>) {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
                <Link
                    key={study.id}
                    href={`/case-studies/${study.id}`}
                    className="group flex flex-col rounded-3xl bg-indigo-950 p-7 text-indigo-100 transition-colors hover:bg-indigo-900 sm:p-9"
                >
                    <span className="text-sm text-indigo-300">{study.role} · {study.timeline}</span>
                    <Heading className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{study.title}</Heading>
                    <p className="mt-3 leading-relaxed">{study.description}</p>
                    <p className="mt-6 border-t border-indigo-800 pt-5 font-medium text-white">{study.outcome[0]}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-8 font-medium text-white">
                        Read the case study
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                </Link>
            ))}
        </div>
    );
}
