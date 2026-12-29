"use client";

import {useEffect, useState} from "react";

const DURATION = 1600;

export function AnimatedCounter({value, suffix = ""}: Readonly<{value: number; suffix?: string}>) {
    // Starts at the final value so it is correct without JavaScript
    const [count, setCount] = useState(value);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let start: number | undefined;
        let handle = requestAnimationFrame(function step(now) {
            start ??= now;
            const progress = Math.min((now - start) / DURATION, 1);
            setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * value));
            if (progress < 1) handle = requestAnimationFrame(step);
        });
        return () => cancelAnimationFrame(handle);
    }, [value]);

    return (
        <span className="tabular-nums font-bold tracking-tight">
            {count.toLocaleString("en-US")}{suffix}
        </span>
    );
}
