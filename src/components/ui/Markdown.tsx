import React from "react";
import ReactMarkdown, {type Components} from "react-markdown";
import {ArrowRight} from "lucide-react";
import CodeBlock from "./CodeBlock";

const components: Components = {
    pre({children}) {
        const {className, children: code} = (children as React.ReactElement<{className?: string; children: string}>).props;
        const language = className?.replace("language-", "") ?? "text";
        const text = String(code).trimEnd();
        return language === "flow" ? <Flow source={text} /> : <CodeBlock code={text} language={language} />;
    },
    code: ({children}) => (
        <code className="rounded bg-card px-1.5 py-0.5 font-mono text-[0.875em] wrap-anywhere text-accent">{children}</code>
    ),
    h2: ({children}) => <h2 className="mt-12 mb-4 font-display text-2xl font-bold tracking-tight text-ink">{children}</h2>,
    h3: ({children}) => <h3 className="mt-8 mb-3 font-display text-xl font-bold tracking-tight text-ink">{children}</h3>,
    p: ({children}) => <p className="my-4">{children}</p>,
    ul: ({children}) => <ul className="my-4 list-disc space-y-2 pl-6">{children}</ul>,
    ol: ({children}) => <ol className="my-4 list-decimal space-y-2 pl-6">{children}</ol>,
    strong: ({children}) => <strong className="font-semibold text-ink">{children}</strong>,
    hr: () => <hr className="my-10 border-line" />,
};

export default function Markdown({children}: Readonly<{children: string}>) {
    return (
        <div className="leading-relaxed text-muted sm:text-lg">
            <ReactMarkdown components={components}>{children}</ReactMarkdown>
        </div>
    );
}

/** A ```flow block: the first line names the diagram, every other line is a step. */
function Flow({source}: Readonly<{source: string}>) {
    const [name, ...steps] = source.split("\n");
    return (
        <ol aria-label={name} className="my-8 flex flex-wrap items-center gap-2 text-sm">
            {steps.map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                    {index > 0 && <ArrowRight size={14} aria-hidden="true" className="text-faint" />}
                    <span className="rounded-lg border border-line bg-card px-3 py-2 font-medium text-ink">{step}</span>
                </li>
            ))}
        </ol>
    );
}
