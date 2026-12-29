import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft, ArrowUpRight} from "lucide-react";
import {CopyButton} from "@/components/ui/CopyButton";
import Markdown from "@/components/ui/Markdown";
import {writings} from "@/data/writings";
import {pageMetadata} from "@/lib/metadata";

type Props = Readonly<{params: Promise<{id: string}>}>;

export function generateStaticParams() {
    return writings.map((post) => ({id: post.id}));
}

export async function generateMetadata({params}: Props) {
    const {id} = await params;
    const post = writings.find((item) => item.id === id);
    return post && pageMetadata({
        title: post.title,
        description: post.excerpt,
        path: `/writing/${id}`,
        image: `/og/${id}.png`,
        article: true,
    });
}

export default async function WritingDetailPage({params}: Props) {
    const {id} = await params;
    const post = writings.find((item) => item.id === id);
    if (!post) notFound();

    return (
        <article className="mx-auto max-w-3xl px-6 pt-24 pb-24">
            <Link href="/writing" className="inline-flex items-center gap-2 text-muted hover:text-accent">
                <ArrowLeft size={16} />
                All writing
            </Link>

            <header className="fade-up mt-8 mb-10">
                <h1 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{post.title}</h1>
                <p className="mt-5 text-muted sm:text-lg">{post.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3 text-sm text-muted">
                    <span>{post.date} · {post.readTime}</span>
                    <CopyButton label="Copy link" />
                </div>
            </header>

            <Image
                src={post.coverImage}
                alt=""
                width={1200}
                height={670}
                loading="eager"
                fetchPriority="high"
                className="mb-10 aspect-video w-full rounded-2xl object-cover"
            />

            <Markdown>{post.content}</Markdown>

            {post.references && (
                <section className="mt-14 border-t border-line pt-8">
                    <h2 className="font-display text-xl font-bold tracking-tight">References</h2>
                    <ul className="mt-4 divide-y divide-line">
                        {post.references.map((reference) => (
                            <li key={reference.url}>
                                <a href={reference.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-3 text-muted hover:text-accent">
                                    {reference.title}
                                    <ArrowUpRight size={16} className="shrink-0" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <footer className="mt-14 flex items-center gap-4 border-t border-line pt-8">
                <Image src="/images/profile/avatar.webp" alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
                <div>
                    <p className="font-semibold">Written by Shubham Gupta</p>
                    <p className="text-sm text-muted">Software Engineer working on machine learning and distributed systems.</p>
                </div>
            </footer>
        </article>
    );
}
