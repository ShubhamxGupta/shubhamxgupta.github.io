import {Briefcase, Code2, FileText, Home, Layers, Mail, MapPin, User, Wrench} from "lucide-react";
import {SiGithub, SiX} from "@icons-pack/react-simple-icons";
import {Linkedin} from "@/components/ui/LinkedinIcon";

export const EMAIL = "shubhamxgupta1@gmail.com";
export const RESUME = "/ShubhamGupta_Resume.pdf";

export const NAV_ITEMS = [
    {name: "Home", href: "/", icon: Home},
    {name: "About", href: "/#about", icon: User},
    {name: "Experience", href: "/#resume", icon: Briefcase},
    {name: "Case Studies", href: "/case-studies", icon: Layers},
    {name: "Projects", href: "/#projects", icon: Code2},
    {name: "Skills", href: "/#skills", icon: Wrench},
    {name: "Writing", href: "/writing", icon: FileText},
    {name: "Now", href: "/now", icon: MapPin},
    {name: "Contact", href: "/#contact", icon: Mail},
];

export const SOCIALS = [
    {name: "GitHub", href: "https://github.com/ShubhamxGupta", icon: SiGithub},
    {name: "LinkedIn", href: "https://www.linkedin.com/in/shubhamxgupta", icon: Linkedin},
    {name: "X (Twitter)", href: "https://x.com/ShubhamxGupta1", icon: SiX},
];
