"use client";

import {useTheme} from "next-themes";
import {Moon, Sun} from "lucide-react";
import React from "react";

export function ThemeButton({className, children}: Readonly<{className?: string; children?: React.ReactNode}>) {
    const {resolvedTheme, setTheme} = useTheme();

    return (
        <button
            type="button"
            aria-label="Switch theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className={className}
        >
            <Sun size={18} className="hidden dark:block" />
            <Moon size={18} className="dark:hidden" />
            {children}
        </button>
    );
}
