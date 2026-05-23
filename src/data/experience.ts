import type { ImageMetadata } from "astro";

export interface Experience {
    company: string;
    role: string;
    start: string;
    end: string | null;
    description?: string;
    logo?: ImageMetadata;
}

const experience: Experience[] = [
    {
        company: "Microsoft",
        role: "Software Engineer",
        start: "Apr 2024",
        end: null,
    },
    {
        company: "Amazon",
        role: "Software Development Engineer",
        start: "Jul 2021",
        end: "Apr 2024",
    },
    {
        company: "University of Florida",
        role: "Full Stack Developer",
        start: "Sep 2020",
        end: "Apr 2021",
    },
];

export default experience;
