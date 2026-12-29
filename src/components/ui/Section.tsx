import {clsx} from "clsx";
import React from "react";

export default function Section({id, title, intro, className, children}: Readonly<{
    id: string;
    title: string;
    intro?: string;
    className?: string;
    children: React.ReactNode;
}>) {
    return (
        <section id={id} className={clsx("relative overflow-clip border-t border-line py-20 sm:py-24", className)}>
            <div className="mx-auto max-w-5xl px-6">
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
                {intro && <p className="mt-3 max-w-2xl text-muted sm:text-lg">{intro}</p>}
                <div className="mt-10 sm:mt-12">{children}</div>
            </div>
        </section>
    );
}
