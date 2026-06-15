import type { ImageMetadata } from "astro";

import androidLogo from "../assets/logos/android-logo.svg";
import driveLogo from "../assets/logos/drive-logo.svg";
import kotlinLogo from "../assets/logos/kotlin-logo.svg";

export interface Tech {
    name: string;
    logo: ImageMetadata;
}

export interface Project {
    id: number;
    name: string;
    description: string;
    technologies: Tech[];
    urls: {
        live?: string;
        github?: string;
    };
}

const projects: Project[] = [
    {
        id: 0,
        name: "Mind Field",
        description: "An end-to-end encrypted journal app for Android with multi-device sync via the Google Drive API.",
        technologies: [
            { name: "Android", logo: androidLogo },
            { name: "Kotlin", logo: kotlinLogo },
            { name: "Google Drive API", logo: driveLogo },
        ],
        urls: {
            github: "https://github.com/yashbellam/MindField",
        },
    },
    {
        id: 1,
        name: "Rep Attack",
        description: "A clean, offline Android app to plan and track gym workouts, including a Wear OS companion app.",
        technologies: [
            { name: "Android", logo: androidLogo },
            { name: "Kotlin", logo: kotlinLogo },
        ],
        urls: {
            github: "https://github.com/yashbellam/RepAttack",
        },
    }
];

export default projects;
