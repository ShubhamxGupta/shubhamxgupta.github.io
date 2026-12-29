"use client";

import {useEffect, useRef, useState} from "react";
import dynamic from "next/dynamic";
import {OPEN_COMMAND_MENU, TOGGLE_TERMINAL} from "@/lib/overlays";

// Loaded on first use, so visitors who never open them don't download them
const CommandMenu = dynamic(() => import("./CommandMenu"), {ssr: false});
const Terminal = dynamic(() => import("@/components/terminal/Terminal"), {ssr: false});

export function Overlays() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [terminal, setTerminal] = useState<"unused" | "open" | "closed">("unused");
    const terminalOpener = useRef<Element | null>(null);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                setMenuOpen((open) => !open);
            }
        };
        const openMenu = () => setMenuOpen(true);
        const toggleTerminal = () => {
            terminalOpener.current = document.activeElement;
            setTerminal((state) => (state === "open" ? "closed" : "open"));
        };
        document.addEventListener("keydown", onKeyDown);
        window.addEventListener(OPEN_COMMAND_MENU, openMenu);
        window.addEventListener(TOGGLE_TERMINAL, toggleTerminal);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            window.removeEventListener(OPEN_COMMAND_MENU, openMenu);
            window.removeEventListener(TOGGLE_TERMINAL, toggleTerminal);
        };
    }, []);

    const closeTerminal = () => {
        setTerminal("closed");
        if (terminalOpener.current instanceof HTMLElement) terminalOpener.current.focus();
    };

    return (
        <>
            {menuOpen && <CommandMenu onClose={() => setMenuOpen(false)} />}
            {terminal !== "unused" && <Terminal open={terminal === "open"} onClose={closeTerminal} />}
        </>
    );
}
