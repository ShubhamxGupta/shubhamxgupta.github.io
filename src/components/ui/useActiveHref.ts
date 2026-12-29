"use client";

import {useEffect, useState} from "react";
import {usePathname} from "next/navigation";
import {NAV_ITEMS} from "@/data/navigation";
import {getActiveHref} from "@/lib/navigation";

export function useActiveHref() {
    const pathname = usePathname();
    const [section, setSection] = useState("home");

    useEffect(() => {
        if (pathname !== "/") return;
        // A line across the middle of the screen: whichever section crosses it is the current one
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.isIntersecting && setSection(entry.target.id)),
            {rootMargin: "-45% 0px -55% 0px"},
        );
        for (const {href} of NAV_ITEMS) {
            const element = document.getElementById(href.split("#")[1] ?? "home");
            if (element) observer.observe(element);
        }
        return () => observer.disconnect();
    }, [pathname]);

    return getActiveHref(pathname, section);
}
