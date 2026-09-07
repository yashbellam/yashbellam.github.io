import type { ImageMetadata } from "astro";

import microsoftLogo from "../assets/logos/microsoft-logo.svg";
import amazonLogo from "../assets/logos/amazon-logo.svg";
import ufLogo from "../assets/logos/uf-logo.svg";

export interface Role {
    title: string;
    start: string;
    end: string | null;
    description?: string;
}

export interface Experience {
    company: string;
    logo: ImageMetadata;
    /** Newest role first. */
    roles: Role[];
}

const experience: Experience[] = [
    {
        company: "Microsoft",
        logo: microsoftLogo,
        roles: [
            {
                title: "Software Engineer II",
                start: "Sep 2026",
                end: null,
            },
            {
                title: "Software Engineer",
                start: "Apr 2024",
                end: "Aug 2026",
            },
        ],
    },
    {
        company: "Amazon",
        logo: amazonLogo,
        roles: [
            {
                title: "Software Development Engineer",
                start: "Jul 2021",
                end: "Apr 2024",
            },
        ],
    },
    {
        company: "University of Florida",
        logo: ufLogo,
        roles: [
            {
                title: "Full Stack Developer",
                start: "Sep 2020",
                end: "Apr 2021",
            },
        ],
    },
];

export default experience;
