export interface CaseStudy {
    id: string;
    title: string;
    description: string;
    role: string;
    timeline: string;
    tags: string[];
    problem: string;
    constraints: string[];
    solution: string; // Markdown
    tradeoffs: {
        decision: string;
        pros: string;
        cons: string;
    }[];
    outcome: string[];
    links?: {label: string; url: string}[];
}

export const caseStudies: CaseStudy[] = [
    {
        id: "xml-to-compose-migration",
        title: "Automated XML to Jetpack Compose Migration",
        description: "Architecting a secure, automated migration tool to modernize legacy Android UI codebases at scale.",
        role: "Team Lead & Lead Researcher",
        timeline: "Aug 2025 - May 2026",
        tags: ["Kotlin", "Static Analysis", "AST Parsing", "Android", "Security"],
        problem:
            "The organization faced a massive debt of legacy XML-based Android layouts. Manual migration to Jetpack Compose was slow, error-prone, and risked introducing security vulnerabilities. The goal was to reduce migration time by 40% while ensuring zero security regressions.",
        constraints: [
            "Zero tolerance for security regressions (hardcoded secrets, PII exposure).",
            "Must support complex, nested XML structures.",
            "The generated Compose code had to be idiomatic and maintainable, not just a 1-to-1 translation.",
            "Limited team size (4 developers) with a strict beta release deadline."
        ],
        solution:
            "Designed a two-stage migration pipeline. \n\n**Stage 1: Static Analysis & Security Interception**\n\nBuilt a custom static analyzer in Kotlin that parses XML ASTs before conversion. It applies a rule set to detect pre-existing vulnerabilities (e.g., hardcoded API keys, insecure input types). If a vulnerability is found, the migration halts with a detailed report, preventing the 'garbage-in-garbage-out' problem.\n\n**Stage 2: Semantic Mapping**\n\nInstead of direct tag-to-composable mapping, we implemented an intermediate semantic layer. This allows capturing intent (e.g., 'a button with a shadow') rather than just properties, enabling us to generate themable Compose components compliant with the new design system.",
        tradeoffs: [
            {
                decision: "Custom AST Parser vs. Regex",
                pros: "Context-aware parsing, significantly fewer false positives, handles nested structures robustly.",
                cons: "Higher initial development effort and complexity.",
            },
            {
                decision: "Halting on Security Errors",
                pros: "Guarantees no migrated code has legacy vulnerabilities. Enforces security-first culture.",
                cons: "Frustrates developers if legacy code is very messy; specific 'ignore' flags had to be implemented.",
            },
        ],
        outcome: [
            "Reduced UI modernization effort by ~40% in initial benchmarks.",
            "Zero critical vulnerabilities found in the beta release code.",
            "Successfully handled complex nested layouts that failed with standard open-source converters.",
        ],
    },
    {
        id: "giftbound",
        title: "GiftBound: Secret Santa Without Accounts",
        description: "Designing a gift exchange where nobody needs a password and nobody sees anyone else's match.",
        role: "Solo Developer",
        timeline: "Jan 2026 - Feb 2026",
        tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "JWT"],
        problem:
            "Most Secret Santa groups run on a chat thread and one person who secretly knows every pairing. The tools that fix this ask a dozen people to create an account for something they use once a year. GiftBound had to keep pairings private without asking anyone to sign up.",
        constraints: [
            "No accounts or passwords for participants.",
            "Pairings must never reach the wrong browser, including the organiser's.",
            "Nobody draws themselves, and a draw can never be left half saved.",
            "Built and run by one person, so few moving parts.",
        ],
        solution: `
**Identity: signed links instead of accounts**

A participant enters the room code, their name and their email. If all three match the guest list, GiftBound emails them a link holding a signed token that names the event, the person and their role. It expires after seven days. Every server action checks that token before touching the database, and only organiser tokens can shuffle, remove people or close an event.

**Privacy: the browser gets one match only**

All database access happens in Next.js server actions. The page receives the visitor's own match and wishlist, plus a participant list with no pairings in it.

**The draw: shuffle, check, save once**

The names go through a Fisher-Yates shuffle. The result is thrown away if anyone drew themselves or, in groups of three or more, if two people drew each other. It tries up to 100 times, then falls back to passing everyone one place along the list, which is always valid. A Postgres function then locks the event and saves all pairings and the new status in a single transaction.
        `,
        tradeoffs: [
            {
                decision: "Emailed Links vs. Accounts",
                pros: "Nothing to remember, and owning the inbox proves who you are.",
                cons: "Anyone holding a forwarded link can use it until it expires, and the app depends on email delivery.",
            },
            {
                decision: "Retry the Shuffle vs. Build a Perfect Cycle",
                pros: "Short, easy to test, and varied: the group can split into several gift loops.",
                cons: "It needs a retry limit and a fallback, where a single cycle would be right the first time.",
            },
            {
                decision: "Polling vs. Realtime Subscriptions",
                pros: "Reuses the same token check and needs no database access from the browser.",
                cons: "Each open page asks for updates every four seconds, and results can appear a few seconds late.",
            },
            {
                decision: "Draw in TypeScript, Save in Postgres",
                pros: "The logic has fast unit tests, while the database guarantees all-or-nothing saving.",
                cons: "The save function has to be deployed separately from the app.",
            },
        ],
        outcome: [
            "Live and covering the whole event: create, join, draw, reveal and close.",
            "Participants join from an email link, with no account.",
            "Creating, joining, shuffling and removing people are written to an audit log.",
        ],
        links: [
            {label: "Open GiftBound", url: "https://giftbound.vercel.app/"},
            {label: "Source code", url: "https://github.com/ShubhamxGupta/secretsanta"},
        ],
    },
];
