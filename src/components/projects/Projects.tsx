import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {SiGithub} from "@icons-pack/react-simple-icons";
import {clsx} from "clsx";
import Section from "@/components/ui/Section";
import {projectsData, type Project} from "@/data/projects";

export default function Projects() {
    return (
        <Section id="projects" title="Projects & demos" intro="One full product and four small things you can play with right now.">
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
                {projectsData.map((project, index) => <ProjectCard key={project.id} project={project} featured={index === 0} />)}
            </div>
            <a
                href="https://github.com/ShubhamxGupta"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-14 inline-flex items-center gap-2 font-medium text-accent hover:underline"
            >
                <SiGithub size={16} />
                More on GitHub
            </a>
        </Section>
    );
}

function ProjectCard({project, featured}: Readonly<{project: Project; featured: boolean}>) {
    return (
        <article className={clsx(featured && "grid gap-6 sm:col-span-2 md:grid-cols-2 md:items-center md:gap-10")}>
            <div className="overflow-hidden rounded-2xl border border-line bg-card">
                <Image src={project.image} alt="" width={1200} height={675} className="aspect-video w-full object-cover" />
            </div>
            <div className={clsx(!featured && "mt-5")}>
                <h3 className={clsx("font-display font-bold tracking-tight", featured ? "text-3xl" : "text-xl")}>{project.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
                <dl className="mt-4 space-y-2 leading-relaxed">
                    <div><dt className="inline font-semibold">Problem: </dt><dd className="inline text-muted">{project.problem}</dd></div>
                    <div><dt className="inline font-semibold">Outcome: </dt><dd className="inline text-muted">{project.outcome}</dd></div>
                </dl>
                <p className="mt-4 text-sm text-faint">{project.techStack.join(" · ")}</p>
                <div className="mt-4 flex gap-5 font-medium">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className="inline-flex items-center gap-1.5 text-accent hover:underline">
                        Open
                        <ArrowUpRight size={16} />
                    </a>
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${project.title}`} className="inline-flex items-center gap-1.5 text-muted hover:underline">
                            <SiGithub size={15} />
                            Source
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
