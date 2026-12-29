"use client";

import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {clsx} from "clsx";
import type {Post} from "@/data/writings";

export default function WritingList({posts}: Readonly<{posts: Omit<Post, "content" | "references">[]}>) {
    const [activeTag, setActiveTag] = useState("All");
    const tags = ["All", ...new Set(posts.flatMap((post) => post.tags))];
    const shown = activeTag === "All"
        ? posts.toSorted((a, b) => Number(!!b.featured) - Number(!!a.featured))
        : posts.filter((post) => post.tags.includes(activeTag));

    return (
        <>
            <div role="group" aria-label="Filter by topic" className="mb-10 flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <button
                        key={tag}
                        type="button"
                        aria-pressed={tag === activeTag}
                        onClick={() => setActiveTag(tag)}
                        className="cursor-pointer rounded-lg border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page"
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
                {shown.map((post) => {
                    const large = activeTag === "All" && post.featured;
                    return (
                        <Link
                            key={post.id}
                            href={`/writing/${post.id}`}
                            className={clsx("group", large && "grid gap-6 sm:col-span-2 md:grid-cols-2 md:items-center md:gap-10")}
                        >
                            <div className="overflow-hidden rounded-2xl">
                                <Image
                                    src={post.coverImage}
                                    alt=""
                                    width={1200}
                                    height={670}
                                    loading={large ? "eager" : "lazy"}
                                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                            <article className={clsx(!large && "mt-5")}>
                                <p className="text-sm text-faint">{post.date} · {post.readTime}</p>
                                <h2 className={clsx("mt-2 font-display font-bold tracking-tight group-hover:text-accent", large ? "text-2xl sm:text-3xl" : "text-xl")}>
                                    {post.title}
                                </h2>
                                <p className="mt-2 leading-relaxed text-muted">{post.excerpt}</p>
                            </article>
                        </Link>
                    );
                })}
            </div>
        </>
    );
}
