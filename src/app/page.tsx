import type {Metadata} from "next";
import Hero from "@/components/home/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {alternates: {canonical: "/"}};

export default function Home() {
    return (
        <>
            <Hero/>
            <About/>
            <Skills/>
            <Experience/>
            <Projects/>
            <Contact/>
        </>
    );
}
