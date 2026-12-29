import Section from "@/components/ui/Section";
import {LeetCode} from "@/components/skills/LeetCode";
import {TheSvgIcon} from "@/components/ui/TheSvgIcon";

interface SkillItem {
    name: string;
    iconName: string;
    description: string;
}

interface SkillCluster {
    title: string;
    skills: SkillItem[];
}

const skillClusters: SkillCluster[] = [
    {
        title: "Machine Learning & Vision",
        skills: [
            {
                name: "Python",
                iconName: "python",
                description: "NumPy, Pandas, Scikit-learn, Multi-threading & Async",
            },
            {
                name: "PyTorch",
                iconName: "pytorch",
                description: "Custom Neural Architectures, Torchvision, CUDA optimization",
            },
            {
                name: "TensorFlow",
                iconName: "tensorflow",
                description: "Model Training, TF-Lite, Quantization & Serving",
            },
            {
                name: "Computer Vision",
                iconName: "opencv",
                description: "OpenCV, YOLO, CNNs, Real-time Feature Tracking",
            },
        ],
    },
    {
        title: "Distributed Systems & Scale",
        skills: [
            {
                name: "C++",
                iconName: "cplusplus",
                description: "Modern C++, STL, Low-latency concurrency & Data Structures",
            },
            {
                name: "FastAPI & Python APIs",
                iconName: "fastapi",
                description: "High-throughput async handlers, typed schemas, JWT auth",
            },
            {
                name: "Docker",
                iconName: "docker",
                description: "Multi-stage reproducible builds, orchestration, isolated envs",
            },
            {
                name: "PostgreSQL & SQL",
                iconName: "postgresql",
                description: "Relational schema design, query optimization, indexing strategies",
            },
        ],
    },
    {
        title: "Modern Web & Developer Platforms",
        skills: [
            {
                name: "Next.js",
                iconName: "nextdotjs",
                description: "App Router, SSR, Turbopack, Tailwind CSS, TypeScript",
            },
            {
                name: "React",
                iconName: "react",
                description: "Modern hooks, concurrent rendering, spatial micro-interactions",
            },
            {
                name: "Git & Automation",
                iconName: "git",
                description: "Trunk-based workflows, GitHub Actions, semantic release",
            },
            {
                name: "Kotlin & Compose",
                iconName: "kotlin",
                description: "Static analysis AST tooling, Android modernization rules",
            },
        ],
    },
];

export default function Skills() {
    return (
        <Section id="skills" title="Skills" intro="What I reach for when building machine learning pipelines, services and interfaces.">
            <div className="divide-y divide-line border-y border-line">
                {skillClusters.map((cluster) => (
                    <div key={cluster.title} className="grid gap-6 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                        <h3 className="font-display text-xl font-bold tracking-tight">{cluster.title}</h3>
                        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                            {cluster.skills.map((skill) => (
                                <li key={skill.name} className="flex gap-4">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white p-2 ring-1 ring-line">
                                        <TheSvgIcon name={skill.iconName} size={24} />
                                    </span>
                                    <div>
                                        <h4 className="font-semibold">{skill.name}</h4>
                                        <p className="mt-0.5 text-sm leading-relaxed text-muted">{skill.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <LeetCode />
        </Section>
    );
}
