"use client";

import React, {useEffect, useRef, useState} from "react";
import {clsx} from "clsx";
import {Maximize2, Minimize2, X} from "lucide-react";
import {EMAIL} from "@/data/navigation";
import {projectsData} from "@/data/projects";

const COMMANDS: Record<string, React.ReactNode> = {
    about: "Shubham Gupta — Software Engineer building intelligent systems at the intersection of ML, distributed scale, and real-time platforms.",
    skills: "Python, PyTorch, C++, FastAPI, Next.js, React, Docker, OpenCV, Transformers, PostgreSQL.",
    projects: (
        <ul className="list-inside list-disc space-y-0.5">
            {projectsData.map((project) => <li key={project.id}>{project.title} — {project.description}</li>)}
        </ul>
    ),
    contact: `Email: ${EMAIL} | LinkedIn: /in/shubhamxgupta | GitHub: @ShubhamxGupta`,
};

const HELP = [
    ["about", "Who I am"],
    ["skills", "What I work with"],
    ["projects", "What I've built"],
    ["contact", "How to reach me"],
    ["clear", "Clear the screen"],
    ["exit", "Close the terminal"],
];

type Entry = {id: number; input: string; output: React.ReactNode};

const WELCOME: Entry = {id: 0, input: "welcome", output: "Welcome to SG-Terminal. Type 'help' to see the commands."};

function runCommand(command: string): React.ReactNode {
    if (command === "") return null;
    if (command === "help") {
        return (
            <dl className="grid grid-cols-[6rem_1fr] gap-y-1">
                {HELP.map(([name, description]) => (
                    <React.Fragment key={name}>
                        <dt className="text-indigo-400">{name}</dt>
                        <dd>{description}</dd>
                    </React.Fragment>
                ))}
            </dl>
        );
    }
    if (Object.hasOwn(COMMANDS, command)) return COMMANDS[command];
    return <span className="text-rose-400">Command not found: {command}. Type &apos;help&apos; for the list.</span>;
}

export default function Terminal({open, onClose}: Readonly<{open: boolean; onClose: () => void}>) {
    const [maximized, setMaximized] = useState(false);
    const [history, setHistory] = useState([WELCOME]);
    const [input, setInput] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    useEffect(() => {
        // Braces matter: newer browsers return a promise here, which React would take for a cleanup function
        inputRef.current?.scrollIntoView({block: "nearest"});
    }, [history]);

    const onSubmit = (event: React.SyntheticEvent) => {
        event.preventDefault();
        const command = input.trim().toLowerCase();
        setInput("");
        if (command === "exit") onClose();
        else if (command === "clear") setHistory([]);
        else setHistory((entries) => [...entries, {id: (entries.at(-1)?.id ?? 0) + 1, input: command, output: runCommand(command)}]);
    };

    return (
        <section
            aria-label="Terminal"
            hidden={!open}
            onKeyDown={(event) => event.key === "Escape" && onClose()}
            className={clsx(
                "fixed z-50 flex-col overflow-hidden border border-stone-700 bg-stone-950 font-mono text-sm text-stone-300 shadow-2xl",
                open && "flex",
                maximized ? "inset-0" : "inset-x-3 bottom-3 h-[min(26rem,70dvh)] rounded-2xl sm:right-6 sm:bottom-6 sm:left-auto sm:w-160",
            )}
        >
            <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900 py-1 pr-1 pl-4">
                <span className="text-xs text-stone-400">sg-terminal</span>
                <div className="flex">
                    <button
                        type="button"
                        aria-label={maximized ? "Restore size" : "Maximize"}
                        onClick={() => setMaximized(!maximized)}
                        className="cursor-pointer p-3 hover:text-white"
                    >
                        {maximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                    </button>
                    <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer p-3 hover:text-white">
                        <X size={14} />
                    </button>
                </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
                <div role="log" className="space-y-3">
                    {history.map((entry) => (
                        <div key={entry.id}>
                            <p className="text-stone-100"><Prompt />{entry.input}</p>
                            {entry.output && <div className="mt-1 pl-5 leading-relaxed text-stone-400">{entry.output}</div>}
                        </div>
                    ))}
                </div>
                <form onSubmit={onSubmit} className="flex items-center">
                    <Prompt />
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        aria-label="Command"
                        autoCapitalize="off"
                        autoComplete="off"
                        spellCheck={false}
                        className="flex-1 bg-transparent text-base text-stone-100 outline-none sm:text-sm"
                    />
                </form>
            </div>
        </section>
    );
}

const Prompt = () => <span aria-hidden="true" className="mr-2 text-emerald-400">➜</span>;
