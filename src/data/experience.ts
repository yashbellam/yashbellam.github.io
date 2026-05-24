import type { ImageMetadata } from "astro";

import microsoftLogo from "../assets/logos/microsoft-logo.svg";
import amazonLogo from "../assets/logos/amazon-logo.svg";
import ufLogo from "../assets/logos/uf-logo.svg";

export interface Experience {
    company: string;
    role: string;
    start: string;
    end: string | null;
    description?: string;
    logo: ImageMetadata;
}

const experience: Experience[] = [
    {
        company: "Microsoft",
        role: "Software Engineer",
        start: "Apr 2024",
        end: null,
        logo: microsoftLogo,
    },
    {
        company: "Amazon",
        role: "Software Development Engineer",
        start: "Jul 2021",
        end: "Apr 2024",
        logo: amazonLogo,
    },
    {
        company: "University of Florida",
        role: "Full Stack Developer",
        start: "Sep 2020",
        end: "Apr 2021",
        logo: ufLogo,
    },
];

export default experience;
