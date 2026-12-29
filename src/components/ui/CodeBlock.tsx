import {bundledLanguages, codeToHtml} from "shiki";
import {CopyButton} from "./CopyButton";

/** Highlighted at build time; only the copy button ships JavaScript. */
export default async function CodeBlock({code, language}: Readonly<{code: string; language: string}>) {
    const html = await codeToHtml(code, {
        lang: language in bundledLanguages ? language : "text",
        theme: "github-dark-default",
    });

    return (
        <div className="my-8 overflow-hidden rounded-xl border border-line bg-stone-950 text-sm">
            <div className="flex items-center justify-between border-b border-stone-800 px-4 py-2.5 font-mono text-xs text-stone-400">
                <span>{language}</span>
                <CopyButton label="Copy code" text={code} />
            </div>
            <div
                className="[&_pre]:overflow-x-auto [&_pre]:bg-transparent! [&_pre]:p-5 [&_pre]:leading-relaxed"
                dangerouslySetInnerHTML={{__html: html}}
            />
        </div>
    );
}
