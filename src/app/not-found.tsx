import type {Metadata} from "next";
import Link from "next/link";

export const metadata: Metadata = {title: "Page not found"};

export default function NotFound() {
    return (
        <div className="mx-auto flex min-h-[80svh] max-w-5xl flex-col justify-center px-6">
            <p className="font-display text-8xl font-bold tracking-tighter text-accent sm:text-9xl">404</p>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">This page doesn&apos;t exist</h1>
            <p className="mt-3 max-w-md text-muted">It may have moved, or the link may have a typo.</p>
            <div className="mt-8 flex gap-6 font-medium text-accent">
                <Link href="/" className="hover:underline">Go home</Link>
                <Link href="/writing" className="hover:underline">Read my writing</Link>
            </div>
        </div>
    );
}
