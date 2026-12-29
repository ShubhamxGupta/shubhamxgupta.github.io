import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";

const FACTS = [
    ["Studying", "B.Tech in Computer Science at VIT Chennai, 8.5 CGPA, graduating in 2027"],
    ["Based in", "Jaipur / Bangalore, India"],
    ["Works on", "Computer vision, real-time APIs, developer tools and modern web apps"],
    ["Exploring", "Multi-modal transformers, agentic orchestration and faster model inference"],
];

export default function About() {
    return (
        <Section id="about" title="Engineering with intention" className="lamp-section">
            {/* Lamp along the top edge, brightest when the section is centred */}
            <div aria-hidden="true" className="section-lamp absolute top-0 left-1/2 -ml-24 h-1 w-48 rounded-full bg-indigo-200 shadow-[0_0_24px_4px_rgb(99_102_241/0.7)]" />

            <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-14">
                <Image
                    src="/images/profile/photo1.webp"
                    alt="Shubham Gupta"
                    width={900}
                    height={900}
                    className="aspect-square w-full rounded-3xl object-cover md:aspect-auto md:h-full"
                />
                <div>
                    <p className="text-xl leading-relaxed sm:text-2xl">
                        Software should be treated as engineering, not improvisation. I value systems that are
                        mathematically grounded, observable by default, and crafted with invisible precision.
                    </p>
                    <dl className="mt-8 divide-y divide-line border-y border-line">
                        {FACTS.map(([term, detail]) => (
                            <div key={term} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr]">
                                <dt className="text-faint">{term}</dt>
                                <dd>{detail}</dd>
                            </div>
                        ))}
                    </dl>
                    <Link href="/now" className="mt-6 inline-block font-medium text-accent hover:underline">
                        What I&apos;m doing now →
                    </Link>
                </div>
            </div>
        </Section>
    );
}
