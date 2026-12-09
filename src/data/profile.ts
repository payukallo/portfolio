import type { Profile } from "../types/profile";

export const profile: Profile = {
  name: "Tommy Payuk Allo",
  about:
    "I am passionate about technology, continuous learning, and designing and building web applications. My professional experience in sales has strengthened my communication, consistency, and problem-solving skills, which I apply to software development.",

  experiences: [
    {
      id: "education",
      title: "Education",
      organization: "Universitas Indonesia Toraja",
      description: "Bachelor's Degree in English Language Education",
    },
    {
      id: "professional",
      title: "Professional Experience",
      organization: "XL Axiata",
      description:
        "Approximately five years of professional experience in sales.",
    },
    {
      id: "bootcamp",
      title: "Full Stack Development Bootcamp",
      organization: "Harisenin.com",
      description: "Full Stack Development — Batch 21",
    },
  ],
  role: "Full Stack Developer",
  description:
    "Building end-to-end web applications, from design to deployment, with a focus on performance, security, and user experience.",
  technologies: ["React", "Node.js", "TypeScript", "TiDB", "MySQL"],
  githubUrl: "https://github.com/payukallo",
  linkedinUrl: "https://www.linkedin.com/in/tommy-payuk-allo-8123b0172/",
  email: "payukallo@gmail.com",
};
