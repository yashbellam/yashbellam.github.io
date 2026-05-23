import type { ImageMetadata } from "astro";

import androidLogo from "../assets/logos/android-logo.svg";
import cssLogo from "../assets/logos/css-logo.svg";
import elixirLogo from "../assets/logos/elixir-logo.svg";
import firebaseLogo from "../assets/logos/firebase-logo.svg";
import htmlLogo from "../assets/logos/html-logo.svg";
import javaLogo from "../assets/logos/java-logo.svg";
import javascriptLogo from "../assets/logos/javascript-logo.svg";
import mapsLogo from "../assets/logos/maps-logo.svg";
import materialUILogo from "../assets/logos/material-ui-logo.svg";
import phoenixLogo from "../assets/logos/phoenix-logo.svg";
import postgresLogo from "../assets/logos/postgres-logo.svg";
import reactLogo from "../assets/logos/react-logo.svg";
import yCombinatorLogo from "../assets/logos/y-combinator-logo.svg";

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
        name: "CongreGator",
        description: "An Android app which helps people walk safely at night by assigning walking partners.",
        technologies: [
            { name: "Java", logo: javaLogo },
            { name: "Android", logo: androidLogo },
            { name: "Firebase", logo: firebaseLogo },
            { name: "Google Places API", logo: mapsLogo },
        ],
        urls: {
            github: "https://github.com/yashbellam/CongreGator",
        },
    },
    {
        id: 1,
        name: "Personal Library",
        description: "A web app which helps users keep track of their reading by adding and deleting books.",
        technologies: [
            { name: "React", logo: reactLogo },
            { name: "HTML", logo: htmlLogo },
            { name: "CSS", logo: cssLogo },
            { name: "JavaScript", logo: javascriptLogo },
            { name: "Material-UI", logo: materialUILogo },
        ],
        urls: {
            live: "https://yashbellam.github.io/Personal-Library/",
            github: "https://github.com/yashbellam/Personal-Library",
        },
    },
    {
        id: 2,
        name: "YAHNA",
        description: "Yet Another Hacker News App with infinite scroll to read news articles right on your phone.",
        technologies: [
            { name: "Java", logo: javaLogo },
            { name: "Android", logo: androidLogo },
            { name: "Hacker News API", logo: yCombinatorLogo },
        ],
        urls: {
            github: "https://github.com/yashbellam/YAHNA",
        },
    },
    {
        id: 3,
        name: "Twitter Clone",
        description: "A full-stack web app that allows users to register, tweet, follow, mention, and use hashtags.",
        technologies: [
            { name: "Elixir", logo: elixirLogo },
            { name: "Phoenix Framework", logo: phoenixLogo },
            { name: "PostgreSQL", logo: postgresLogo },
            { name: "HTML", logo: htmlLogo },
            { name: "CSS", logo: cssLogo },
            { name: "JavaScript", logo: javascriptLogo },
        ],
        urls: {
            github: "https://github.com/yashbellam/Twitter-Clone",
        },
    },
    {
        id: 4,
        name: "Etch-a-Sketch",
        description: "A digital Etch-a-Sketch pad that allows users to write by tracing the path with their cursor.",
        technologies: [
            { name: "HTML", logo: htmlLogo },
            { name: "CSS", logo: cssLogo },
            { name: "JavaScript", logo: javascriptLogo },
        ],
        urls: {
            live: "https://yashbellam.github.io/etch-a-sketch/",
            github: "https://github.com/yashbellam/etch-a-sketch",
        },
    },
];

export default projects;
