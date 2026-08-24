export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: "PORTFOLIO WEBSITE",
    description:
      "A personal portfolio designed to present professional experience, skills, achievements, research, and ongoing work through a structured digital experience.",
    technologies: [
      "React",
      "TypeScript",
      "CSS",
      "Vite",
    ],
  },
  {
    title: "RESEARCH & ANALYSIS",
    description:
      "Research and analytical work focused on understanding information, identifying useful patterns, and presenting conclusions clearly.",
    technologies: [
      "Research",
      "Data Analysis",
      "Documentation",
    ],
  },
  {
    title: "DIGITAL WORK",
    description:
      "Practical exploration of digital tools, online research, SEO, content, and web technologies.",
    technologies: [
      "SEO",
      "Web Technologies",
      "Digital Research",
    ],
  },
  {
    title: "BUSINESS ANALYSIS",
    description:
      "Practical work involving business processes, information, operations, and problem-solving.",
    technologies: [
      "Business Analysis",
      "Operations",
      "Problem Solving",
    ],
  },
];