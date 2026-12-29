import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft, ArrowUpRight} from "lucide-react";
import Markdown from "@/components/ui/Markdown";
import {caseStudies} from "@/data/caseStudies";
import {pageMetadata} from "@/lib/metadata";

type Props = Readonly<{params: Promise<{id: string}>}>;

const HEADING = "font-display text-2xl font-bold tracking-tight sm:text-3xl";

export function generateStaticParams() {
    return caseStudies.map((study) => ({id: study.id}));
}

export async function generateMetadata({params}: Props) {
    const {id} = await params;
    const study = caseStudies.find((item) => item.id === id);
    return study && pageMetadata({
        title: study.title,
        description: study.description,
        path: `/case-studies/${id}`,
        image: `/og/${id}.png`,
        article: true,
    });
}

export default async function CaseStudyDetailPage({params}: Props) {
    const {id} = await params;
    const study = caseStudies.find((item) => item.id === id);
    if (!study) notFound();

    return (
        <article className="mx-auto max-w-4xl px-6 pt-24 pb-24">
            <Link href="/case-studies" className="inline-flex items-center gap-2 text-muted hover:text-accent">
                <ArrowLeft size={16} />
                All case studies
            </Link>

            <header className="fade-up mt-8">
                <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{study.title}</h1>
                <p className="mt-5 max-w-2xl text-muted sm:text-lg">{study.description}</p>
                <dl className="mt-8 grid gap-5 border-y border-line py-5 sm:grid-cols-[1fr_1fr_2fr]">
                    {[["Role", study.role], ["Timeline", study.timeline], ["Built with", study.tags.join(", ")]].map(([term, detail]) => (
                        <div key={term}>
                            <dt className="text-sm text-faint">{term}</dt>
                            <dd className="mt-1 font-medium">{detail}</dd>
                        </div>
                    ))}
                </dl>
                {study.links && (
                    <p className="mt-5 flex flex-wrap gap-6 font-medium">
                        {study.links.map((link) => (
                            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:underline">
                                {link.label}
                                <ArrowUpRight size={16} />
                            </a>
                        ))}
                    </p>
                )}
            </header>

            <div className="mt-14 space-y-16">
                <section className="grid gap-10 md:grid-cols-[3fr_2fr]">
                    <div>
                        <h2 className={HEADING}>The problem</h2>
                        <p className="mt-4 leading-relaxed text-muted sm:text-lg">{study.problem}</p>
                    </div>
                    <div className="border-l-2 border-accent pl-6">
                        <h3 className="font-semibold">Constraints</h3>
                        <ul className="mt-3 space-y-3 leading-relaxed text-muted">
                            {study.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className={HEADING}>The solution</h2>
                    <Markdown>{study.solution}</Markdown>
                </section>

                <section>
                    <h2 className={HEADING}>Decisions and trade-offs</h2>
                    <div className="mt-6 divide-y divide-line border-y border-line">
                        {study.tradeoffs.map((tradeoff) => (
                            <div key={tradeoff.decision} className="grid gap-3 py-6 md:grid-cols-[2fr_3fr] md:gap-8">
                                <h3 className="font-semibold">{tradeoff.decision}</h3>
                                <div className="space-y-2 leading-relaxed text-muted">
                                    <p><strong className="font-semibold text-ink">Gained: </strong>{tradeoff.pros}</p>
                                    <p><strong className="font-semibold text-ink">Paid: </strong>{tradeoff.cons}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-3xl bg-indigo-950 p-8 text-white sm:p-10">
                    <h2 className={HEADING}>The outcome</h2>
                    <ul className="mt-6 grid gap-6 leading-relaxed text-indigo-100 sm:grid-cols-3">
                        {study.outcome.map((item) => <li key={item} className="border-t border-indigo-700 pt-4">{item}</li>)}
                    </ul>
                </section>
            </div>
        </article>
    );
}
