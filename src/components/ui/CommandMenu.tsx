"use client";

import React, {useEffect, useRef} from "react";
import {Command} from "cmdk";
import {useRouter} from "next/navigation";
import {useTheme} from "next-themes";
import {ExternalLink, Search, SunMoon, Terminal} from "lucide-react";
import {NAV_ITEMS, SOCIALS} from "@/data/navigation";
import {toggleTerminal} from "@/lib/overlays";

const GROUP =
    "mb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-faint";

export default function CommandMenu({onClose}: Readonly<{onClose: () => void}>) {
    const dialog = useRef<HTMLDialogElement>(null);
    const router = useRouter();
    const {resolvedTheme, setTheme} = useTheme();

    useEffect(() => {
        dialog.current?.showModal();
        dialog.current?.querySelector("input")?.focus();
    }, []);

    const run = (action: () => void) => () => {
        dialog.current?.close();
        action();
    };

    return (
        <dialog
            ref={dialog}
            aria-label="Command menu"
            onClose={onClose}
            onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
            className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-2xl border border-line bg-page text-ink shadow-2xl"
        >
            <Command label="Command menu">
                <div className="flex items-center gap-3 border-b border-line px-4">
                    <Search size={18} className="text-faint" />
                    <Command.Input
                        placeholder="Search pages and actions"
                        className="h-14 flex-1 bg-transparent outline-none placeholder:text-faint"
                    />
                    <kbd className="rounded bg-card px-2 py-0.5 font-mono text-xs text-faint">Esc</kbd>
                </div>
                <Command.List className="h-80 overflow-y-auto p-2">
                    <Command.Empty className="py-6 text-center text-sm text-muted">No results found.</Command.Empty>
                    <Command.Group heading="Go to" className={GROUP}>
                        {NAV_ITEMS.map(({name, href, icon: Icon}) => (
                            <Item key={name} onSelect={run(() => router.push(href))}>
                                <Icon size={16} />
                                {name}
                            </Item>
                        ))}
                    </Command.Group>
                    <Command.Group heading="Actions" className={GROUP}>
                        <Item onSelect={run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
                            <SunMoon size={16} />
                            Switch theme
                        </Item>
                        <Item onSelect={run(toggleTerminal)}>
                            <Terminal size={16} />
                            Open terminal
                        </Item>
                    </Command.Group>
                    <Command.Group heading="Elsewhere" className={GROUP}>
                        {SOCIALS.map(({name, href, icon: Icon}) => (
                            <Item key={name} onSelect={run(() => window.open(href, "_blank", "noopener,noreferrer"))}>
                                <Icon size={16} />
                                {name}
                                <ExternalLink size={14} className="ml-auto text-faint" />
                            </Item>
                        ))}
                    </Command.Group>
                </Command.List>
            </Command>
        </dialog>
    );
}

function Item({children, onSelect}: Readonly<{children: React.ReactNode; onSelect: () => void}>) {
    return (
        <Command.Item
            onSelect={onSelect}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted aria-selected:bg-card aria-selected:text-ink"
        >
            {children}
        </Command.Item>
    );
}
