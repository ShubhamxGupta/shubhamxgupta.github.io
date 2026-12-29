import Image from "next/image";
import {Download} from "lucide-react";
import Section from "@/components/ui/Section";
import {RESUME} from "@/data/navigation";
import {experienceData, type ExperienceItem} from "@/data/experience";

const GROUPS: [string, ExperienceItem["type"]][] = [["Work", "work"], ["Education", "education"]];

export default function Experience() {
    return (
        <Section id="resume" title="Experience & education">
            {GROUPS.map(([label, type]) => (
                <div key={type} className="mb-12">
                    <h3 className="mb-2 font-medium text-accent">{label}</h3>
                    <ol className="divide-y divide-line border-y border-line">
                        {experienceData.filter((item) => item.type === type).map((item) => (
                            <li key={item.id} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                                <div className="flex items-center gap-3 self-start">
                                    <Image src={item.logo} alt="" width={44} height={44} className="size-11 rounded-full border border-line bg-white object-cover" />
                                    <span className="text-sm text-muted">{item.period}</span>
                                </div>
                                <div>
                                    <h4 className="font-display text-xl font-bold tracking-tight">{item.role}</h4>
                                    <p className="mt-1 text-muted">{item.company}</p>
                                    {item.description && <p className="mt-3 leading-relaxed">{item.description}</p>}
                                    {item.achievements && (
                                        <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-faint">
                                            {item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                                        </ul>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            ))}
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">
                <Download size={16} />
                Download my resume
            </a>
        </Section>
    );
}
