"use client";

import {useEffect, useState} from "react";
import {Check, Copy, X} from "lucide-react";

/** Copies `text`, or the page address when no text is given. */
export function CopyButton({label, text}: Readonly<{label: string; text?: string}>) {
    const [result, setResult] = useState<"copied" | "failed" | null>(null);

    useEffect(() => {
        if (!result) return;
        const timer = setTimeout(() => setResult(null), 2000);
        return () => clearTimeout(timer);
    }, [result]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text ?? window.location.href);
            setResult("copied");
        } catch {
            setResult("failed");
        }
    };

    const Icon = result === "copied" ? Check : result === "failed" ? X : Copy;
    return (
        <button type="button" onClick={copy} className="inline-flex cursor-pointer items-center gap-1.5 hover:underline">
            <Icon size={14} />
            <span aria-live="polite">{result === "copied" ? "Copied" : result === "failed" ? "Copy failed" : label}</span>
        </button>
    );
}
