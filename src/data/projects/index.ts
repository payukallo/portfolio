import type { Project } from "../../types/project";

import { chillProject } from "./chill";
import { todoProject } from "./todo";
import { portfolioProject } from "./portfolio";

export const projects: Project[] = [
  chillProject,
  todoProject,
  portfolioProject,
];

export const getFeaturedProjects = () =>
  projects.filter((project) => project.featured);

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
