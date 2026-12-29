"use client";

import {useEffect, useRef} from "react";

/** A soft glow behind the pointer. Moves one small layer, so the page itself is never repainted. */
export default function SpotlightCursor() {
    const glow = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || !glow.current) return;
            glow.current.style.translate = `${event.clientX - 60}px ${event.clientY - 60}px`;
            glow.current.style.opacity = "1";
        };
        window.addEventListener("pointermove", onMove, {passive: true});
        return () => window.removeEventListener("pointermove", onMove);
    }, []);

    return (
        <div
            ref={glow}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-30 size-30 rounded-full bg-[radial-gradient(circle,rgb(129_140_248/0.2),transparent_65%)] opacity-0 will-change-[translate]"
        />
    );
}
