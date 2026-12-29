import type {Metadata} from "next";
import About from "@/components/about/About";
import CaseStudies from "@/components/case-studies/CaseStudies";
import Contact from "@/components/contact/Contact";
import Experience from "@/components/experience/Experience";
import Hero from "@/components/home/Hero";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import {FEED_LINK} from "@/lib/metadata";

export const metadata: Metadata = {alternates: {canonical: "/", types: FEED_LINK}};

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Experience />
            <CaseStudies />
            <Projects />
            <Skills />
            <Contact />
        </>
    );
}
