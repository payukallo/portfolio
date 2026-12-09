import type { GalleryImage } from "./gallery";

export interface ProjectSection {
  id: string;
  title: string;
  description: string;
  items?: string[];
}

export interface ArchitectureLayer {
  title: string;
  description: string;
  technologies: string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;

  technologies: string[];
  features: string[];

  githubUrl: string;
  demoUrl?: string;

  imageUrl?: string;
  featuredImageUrl?: string;
  gallery?: readonly GalleryImage[];

  featured: boolean;

  sections?: ProjectSection[];
  architecture?: ArchitectureLayer[];
}
