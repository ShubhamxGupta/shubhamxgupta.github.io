import type {Metadata} from "next";
import {DM_Sans, JetBrains_Mono, Space_Grotesk} from "next/font/google";
import {ThemeProvider} from "next-themes";
import React from "react";
import Footer from "@/components/layout/Footer";
import {Dock} from "@/components/ui/Dock";
import {MobileMenu} from "@/components/ui/MobileMenu";
import {Overlays} from "@/components/ui/Overlays";
import SpotlightCursor from "@/components/ui/SpotlightCursor";
import {SOCIALS} from "@/data/navigation";
import {pageMetadata, SITE_URL} from "@/lib/metadata";
import "./globals.css";

const displayFont = Space_Grotesk({variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"]});
const sansFont = DM_Sans({variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"]});
const monoFont = JetBrains_Mono({variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"]});

const title = "Shubham Gupta — Software Engineer & ML Systems Builder";

export const metadata: Metadata = {
    ...pageMetadata({
        title,
        description:
            "Personal portfolio of Shubham Gupta — Software Engineer building intelligent systems at the intersection of Machine Learning, distributed scale, and real-time platforms.",
        path: "/",
    }),
    title: {default: title, template: "%s | Shubham Gupta"},
    alternates: null, // each page sets its own canonical URL
    metadataBase: new URL(SITE_URL),
    manifest: "/site.webmanifest",
    icons: {
        icon: [
            {url: "/favicon-32x32.png", sizes: "32x32", type: "image/png"},
            {url: "/favicon-16x16.png", sizes: "16x16", type: "image/png"},
        ],
        apple: "/apple-touch-icon.png",
    },
};

const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shubham Gupta",
    url: SITE_URL,
    jobTitle: "Software Engineer",
    sameAs: SOCIALS.map((social) => social.href),
    knowsAbout: [
        "Artificial Intelligence",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "Distributed Systems",
        "Software Engineering",
    ],
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
            <body
                className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} bg-page font-sans text-ink antialiased selection:bg-accent/25`}
            >
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{__html: JSON.stringify(person).replace(/</g, "\\u003c")}}
                />
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
                    <a
                        href="#main"
                        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
                    >
                        Skip to content
                    </a>
                    <div aria-hidden="true" className="scroll-progress fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" />
                    <SpotlightCursor />
                    <Dock />
                    <MobileMenu />
                    <main id="main" className="min-h-screen">{children}</main>
                    <Footer />
                    <Overlays />
                </ThemeProvider>
            </body>
        </html>
    );
}
