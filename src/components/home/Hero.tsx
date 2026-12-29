import {ArrowRight, FileText} from "lucide-react";
import Link from "next/link";
import {RESUME, SOCIALS} from "@/data/navigation";
import leetcode from "@/data/leetcode.json";

const SECONDARY = "inline-flex h-11 items-center justify-center rounded-xl border border-line bg-card transition hover:border-accent active:scale-95";

const FACTS = [
    {value: "40%", label: "less UI migration effort at Samsung PRISM"},
    {value: leetcode.contest.rating.toLocaleString("en-US"), label: `LeetCode ${leetcode.contest.badge}, top ${leetcode.contest.topPercentage}% in contests`},
    {value: String(leetcode.totalSolved), label: "LeetCode problems solved"},
];

export default function Hero() {
    return (
        <section id="home" className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-clip px-6 py-20 text-center">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800f_1px,transparent_1px),linear-gradient(to_bottom,#8080800f_1px,transparent_1px),radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent)] bg-[size:32px_32px,32px_32px,100%_100%] mask-[linear-gradient(#000_60%,transparent)]"
            />

            <p className="fade-up mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-1.5 text-xs text-muted sm:text-sm">
                <span className="size-2 rounded-full bg-emerald-500" />
                <span>Incoming Software Engineer @ <strong className="font-semibold text-ink">Walmart Global Tech</strong></span>
            </p>

            <h1 className="font-display text-5xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">Shubham Gupta</h1>

            <p className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-balance text-muted sm:text-2xl">
                Software Engineer building intelligent systems at the intersection of{" "}
                <strong className="font-semibold text-ink">Machine Learning</strong> &amp;{" "}
                <strong className="font-semibold text-ink">distributed scale</strong>.
            </p>

            <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
                <Link
                    href="/#case-studies"
                    className="group inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-white transition hover:bg-indigo-500 active:scale-95"
                >
                    See my work
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={RESUME} target="_blank" rel="noopener noreferrer" className={`${SECONDARY} gap-2 px-5`}>
                    <FileText size={15} />
                    Resume
                </a>
                <div className="flex gap-2">
                    {SOCIALS.map(({name, href, icon: Icon}) => (
                        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={`${SECONDARY} w-11 text-muted hover:text-accent`}>
                            <Icon size={16} />
                        </a>
                    ))}
                </div>
            </div>

            <dl className="fade-up mt-16 grid w-full max-w-3xl gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
                {FACTS.map((fact) => (
                    <div key={fact.label} className="flex flex-col-reverse items-center justify-end gap-1 px-6">
                        <dt className="max-w-48 text-sm text-muted">{fact.label}</dt>
                        <dd className="font-display text-3xl font-bold tabular-nums sm:text-4xl">{fact.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
