import PageHeader from "@/components/ui/PageHeader";
import {pageMetadata} from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "Now",
    description: "What Shubham Gupta is focused on, building and learning right now.",
    path: "/now",
});

const SECTIONS = [
    ["Building", [
        "Real-time telemetry pipelines and trace context propagation tools.",
        "Experiments with typed JSON generation at the model boundary.",
    ]],
    ["Learning", [
        "Rust and low-latency systems.",
        "WebGPU and compute shaders.",
        "Distributed consensus: Raft, and Designing Data-Intensive Applications.",
    ]],
    ["Next up", [
        "Ship open-source AST transformation rules for declarative UI migration.",
        "Publish more case studies on microservice telemetry and AST analysis.",
    ]],
] as const;

export default function NowPage() {
    return (
        <div className="mx-auto max-w-5xl px-6 pt-24 pb-24">
            <PageHeader title="Now" intro="What I'm focused on at the moment, from Jaipur / Bangalore, India." />
            <p className="max-w-3xl text-2xl leading-relaxed sm:text-3xl sm:leading-relaxed">
                I&apos;m deep-diving into <strong className="font-semibold text-accent">machine learning systems engineering</strong>:
                deterministic interfaces, low-latency speculative inference pipelines, and distributed observability platforms.
            </p>
            <div className="mt-14 divide-y divide-line border-y border-line">
                {SECTIONS.map(([title, items]) => (
                    <section key={title} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                        <h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>
                        <ul className="space-y-3 leading-relaxed text-muted sm:text-lg">
                            {items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </section>
                ))}
            </div>
            <p className="mt-8 text-sm text-faint">
                Last updated September 2026. Inspired by{" "}
                <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">Derek Sivers&apos; now page movement</a>.
            </p>
        </div>
    );
}
