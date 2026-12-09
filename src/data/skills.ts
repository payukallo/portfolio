import type { SkillGroup } from "../types/skill";

export const skills: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite"],
  },
  {
    id: "backend",
    title: "Backend",
    technologies: ["Node.js", "Express", "REST API", "JWT"],
  },
  {
    id: "database",
    title: "Database",
    technologies: ["MySQL", "TiDB", "SQL", "Database Design"],
  },
  {
    id: "tools",
    title: "Tools & Deployment",
    technologies: ["Git", "GitHub", "VS Code", "DBeaver", "Vercel"],
  },
];
