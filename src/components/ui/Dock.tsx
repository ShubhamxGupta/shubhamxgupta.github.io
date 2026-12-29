"use client";

import React, {useEffect, useState} from "react";
import Link from "next/link";
import {clsx} from "clsx";
import {Search, Terminal} from "lucide-react";
import {NAV_ITEMS} from "@/data/navigation";
import {openCommandMenu, toggleTerminal} from "@/lib/overlays";
import {ThemeButton} from "./ThemeButton";
import {useActiveHref} from "./useActiveHref";

const ITEM =
    "group relative flex size-10 items-center justify-center rounded-xl text-muted transition-colors hover:bg-card hover:text-ink [&>svg]:transition-transform [&>svg]:duration-200 hover:[&>svg]:-translate-y-0.5 hover:[&>svg]:scale-125";

export function Dock() {
    const activeHref = useActiveHref();
    const hidden = useHideOnScrollDown();

    return (
        <nav
            aria-label="Main"
            className={clsx(
                "fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center rounded-2xl border border-line bg-page/85 p-1 shadow-xl shadow-black/10 backdrop-blur-xl transition-transform duration-300 has-focus-visible:translate-y-0 md:flex",
                hidden && "translate-y-24",
            )}
        >
            {NAV_ITEMS.map(({name, href, icon: Icon}) => {
                const active = href === activeHref;
                return (
                    <Link
                        key={name}
                        href={href}
                        aria-label={name}
                        aria-current={active ? (href.startsWith("/#") ? "location" : "page") : undefined}
                        className={clsx(ITEM, active && "bg-card text-accent!")}
                    >
                        <Icon size={18} />
                        <Tooltip>{name}</Tooltip>
                    </Link>
                );
            })}
            <span className="mx-1 h-6 w-px bg-line" />
            <button type="button" aria-label="Open terminal" onClick={toggleTerminal} className={ITEM}>
                <Terminal size={18} />
                <Tooltip>Terminal</Tooltip>
            </button>
            <ThemeButton className={ITEM}>
                <Tooltip>Theme</Tooltip>
            </ThemeButton>
            <button type="button" aria-label="Search" onClick={openCommandMenu} className={ITEM}>
                <Search size={18} />
                <Tooltip>Search · Ctrl K</Tooltip>
            </button>
        </nav>
    );
}

function Tooltip({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <span
            data-tooltip
            aria-hidden="true"
            className="pointer-events-none absolute bottom-full mb-3 rounded-md bg-ink px-2 py-1 text-xs font-medium whitespace-nowrap text-page opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
            {children}
        </span>
    );
}

function useHideOnScrollDown() {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            if (Math.abs(y - last) < 8) return;
            setHidden(y > last && y > 200);
            last = y;
        };
        window.addEventListener("scroll", onScroll, {passive: true});
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return hidden;
}
