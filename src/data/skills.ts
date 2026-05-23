import type { ImageMetadata } from "astro";

import androidLogo from "../assets/logos/android-logo.svg";
import cLogo from "../assets/logos/c-logo.svg";
import cSharpLogo from "../assets/logos/c-sharp-logo.svg";
import cssLogo from "../assets/logos/css-logo.svg";
import databaseLogo from "../assets/logos/database-logo.svg";
import elixirLogo from "../assets/logos/elixir-logo.svg";
import gitLogo from "../assets/logos/git-logo.svg";
import htmlLogo from "../assets/logos/html-logo.svg";
import javaLogo from "../assets/logos/java-logo.svg";
import javascriptLogo from "../assets/logos/javascript-logo.svg";
import kotlinLogo from "../assets/logos/kotlin-logo.svg";
import phpLogo from "../assets/logos/php-logo.svg";
import pythonLogo from "../assets/logos/python-logo.svg";
import reactLogo from "../assets/logos/react-logo.svg";
import springBootLogo from "../assets/logos/spring-boot-logo.svg";

export interface Skill {
    name: string;
    logo: ImageMetadata;
}

const skills: Skill[] = [
    { name: "Java", logo: javaLogo },
    { name: "JavaScript", logo: javascriptLogo },
    { name: "HTML", logo: htmlLogo },
    { name: "CSS", logo: cssLogo },
    { name: "Android", logo: androidLogo },
    { name: "Git", logo: gitLogo },
    { name: "React", logo: reactLogo },
    { name: "Spring Boot", logo: springBootLogo },
    { name: "Python", logo: pythonLogo },
    { name: "C#", logo: cSharpLogo },
    { name: "SQL", logo: databaseLogo },
    { name: "PHP", logo: phpLogo },
    { name: "Kotlin", logo: kotlinLogo },
    { name: "Elixir", logo: elixirLogo },
    { name: "C", logo: cLogo },
];

export default skills;
