import Link from "next/link";
import {Mail, Rss} from "lucide-react";
import {EMAIL, NAV_ITEMS, SOCIALS} from "@/data/navigation";

const LINKS = [
    ...SOCIALS,
    {name: "Email", href: `mailto:${EMAIL}`, icon: Mail},
    {name: "RSS feed", href: "/feed.xml", icon: Rss},
];

const SIGNATURE = "block font-display text-[clamp(2.25rem,9vw,7rem)] font-bold tracking-tighter whitespace-nowrap";

export default function Footer() {
    return (
        <footer className="border-t border-line pt-14 pb-28">
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6">
                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-muted">
                    {NAV_ITEMS.map(({name, href}) => (
                        <Link key={name} href={href} className="hover:text-accent">{name}</Link>
                    ))}
                </nav>

                {/* Outlined name that fills in on hover; the link goes back to the top */}
                <a href="#" aria-label="Back to top" className="group relative">
                    <span className={`${SIGNATURE} signature-outline text-transparent`}>Shubham Gupta</span>
                    <span
                        aria-hidden="true"
                        className={`${SIGNATURE} absolute inset-0 transition-[clip-path] duration-700 [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)]`}
                    >
                        Shubham Gupta
                    </span>
                </a>

                <div className="flex gap-3">
                    {LINKS.map(({name, href, icon: Icon}) => (
                        <a
                            key={name}
                            href={href}
                            aria-label={name}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="flex size-11 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                        >
                            <Icon size={18} />
                        </a>
                    ))}
                </div>

                <p className="text-center text-sm text-faint">
                    © {new Date().getFullYear()} Shubham Gupta. Built with Next.js and Tailwind CSS.
                </p>
            </div>
        </footer>
    );
}
