export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    link: string;
    github?: string;
    techStack: string[];
    problem: string;
    outcome: string;
}

export const projectsData: Project[] = [
    {
        id: "giftbound",
        title: "GiftBound",
        description:
            "A Secret Santa organiser where people join from an emailed link instead of creating an account.",
        image: "/images/projects/giftbound.webp",
        link: "https://giftbound.vercel.app/",
        github: "https://github.com/ShubhamxGupta/secretsanta",
        techStack: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
        problem:
            "Organizing Secret Santa events manually is chaotic and lacks privacy.",
        outcome:
            "Streamlined event creation and participant assignment with a polished UI.",
    },
    {
        id: "wifi-card",
        title: "WiFi Card Generator",
        description:
            "Turns a network name and password into a printable card with a QR code that guests can scan.",
        image: "/images/projects/wifi-card.webp",
        link: "/projects/wifi-card-generator/index.html",
        techStack: ["Vanilla JS", "QR Code Generation", "HTML & CSS"],
        problem:
            "Sharing complex WiFi passwords manually is error-prone and insecure.",
        outcome:
            "The code is drawn in the browser, so credentials never leave the user's device.",
    },
    {
        id: "rubiks-cube",
        title: "Rubik's Cube Simulator",
        description:
            "An interactive 3D cube with a timer, colour themes and solve statistics.",
        image: "/images/projects/rubiks-cube.webp",
        link: "/projects/the-cube/index.html",
        techStack: ["Three.js", "WebGL", "Vanilla JS"],
        problem:
            "A drag on a flat screen has to become the right turn of the right face in 3D.",
        outcome:
            "Plays from 2x2 to 5x5 with mouse or touch, and keeps your best times in the browser.",
    },
    {
        id: "hug-bunny",
        title: "Hug Bunny Game",
        description:
            "Walk a bear around the map and hug every sad bunny until all of them are happy.",
        image: "/images/projects/hug-bunny.webp",
        link: "/projects/hug-bunny-game/hug-bunny-game.html",
        techStack: ["Vanilla JS", "CSS Sprites", "HTML & CSS"],
        problem:
            "Building smooth character animation and collision detection without a game engine.",
        outcome:
            "A playable browser game made of plain page elements, with zero external dependencies.",
    },
    {
        id: "claw-machine",
        title: "Claw Machine",
        description:
            "An arcade claw machine you steer with two buttons to grab a pixel-art toy.",
        image: "/images/projects/claw-machine.webp",
        link: "/projects/claw-machine/claw-machine.html",
        techStack: ["Vanilla JS", "CSS Animation", "Game Logic"],
        problem: "Making a grab feel believable without a physics engine.",
        outcome:
            "Overlap checks decide which toy is caught, and it swings from the point where the claw closed.",
    },
];
