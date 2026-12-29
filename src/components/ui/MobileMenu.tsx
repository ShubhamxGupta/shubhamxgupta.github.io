"use client";

import {useRef} from "react";
import Link from "next/link";
import {clsx} from "clsx";
import {Menu, Terminal, X} from "lucide-react";
import {NAV_ITEMS, SOCIALS} from "@/data/navigation";
import {toggleTerminal} from "@/lib/overlays";
import {ThemeButton} from "./ThemeButton";
import {useActiveHref} from "./useActiveHref";

const ROUND = "flex size-11 items-center justify-center rounded-full border border-line bg-page/85 backdrop-blur-md";
const ROW = "flex w-full items-center gap-4 rounded-xl px-4 py-3 text-lg font-medium";

export function MobileMenu() {
    const dialog = useRef<HTMLDialogElement>(null);
    const activeHref = useActiveHref();
    const close = () => dialog.current?.close();

    return (
        <>
            <div className="fixed top-4 right-4 z-40 flex gap-2 md:hidden">
                <ThemeButton className={ROUND} />
                <button type="button" aria-label="Open menu" onClick={() => dialog.current?.showModal()} className={ROUND}>
                    <Menu size={20} />
                </button>
            </div>

            {/* A modal <dialog> gives us the focus trap and Escape for free */}
            <dialog ref={dialog} aria-label="Menu" className="h-dvh max-h-none w-screen max-w-none bg-page text-ink">
                <div className="flex min-h-full flex-col p-4">
                    <button type="button" aria-label="Close menu" onClick={close} className={clsx(ROUND, "self-end")}>
                        <X size={20} />
                    </button>
                    <nav aria-label="Mobile" className="my-auto py-4">
                        {NAV_ITEMS.map(({name, href, icon: Icon}) => {
                            const active = href === activeHref;
                            return (
                                <Link
                                    key={name}
                                    href={href}
                                    onClick={close}
                                    aria-current={active ? (href.startsWith("/#") ? "location" : "page") : undefined}
                                    className={clsx(ROW, active ? "bg-card text-accent" : "text-muted")}
                                >
                                    <Icon size={20} />
                                    {name}
                                </Link>
                            );
                        })}
                        <button
                            type="button"
                            className={clsx(ROW, "text-muted")}
                            onClick={() => {
                                close();
                                toggleTerminal();
                            }}
                        >
                            <Terminal size={20} />
                            Terminal
                        </button>
                    </nav>
                    <div className="flex justify-center gap-3">
                        {SOCIALS.map(({name, href, icon: Icon}) => (
                            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={ROUND}>
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>
            </dialog>
        </>
    );
}
