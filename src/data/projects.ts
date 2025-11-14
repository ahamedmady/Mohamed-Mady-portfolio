export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  technologies: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "puddle",
    title: "Puddle — E-commerce Platform",
    period: "Apr 2025 – May 2025",
    description: "A fully functional Django-based e-commerce platform with user accounts, product management, shopping cart, and admin tools.",
    technologies: ["Django", "Python", "PostgreSQL", "HTML", "CSS"],
  },
  {
    id: "data-analysis",
    title: "Technical Data Analysis",
    period: "2024",
    description: "Data analysis project on engineering datasets for pattern recognition and optimization.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    id: "process-simulation",
    title: "Chemical Process Simulation",
    period: "2024",
    description: "Simulation of chemical systems using engineering principles and data methods.",
    technologies: ["Python", "Chemical Engineering", "Data Analysis"],
  },
  {
    id: "js-projects",
    title: "JavaScript Mini Projects",
    period: "2024",
    description: "Interactive components built for practice and UI development.",
    technologies: ["JavaScript", "HTML", "CSS", "DOM Manipulation"],
  },
];
