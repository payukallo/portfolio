import type { GalleryImage } from "../types/gallery";

const BASE = "/images/projects/todo";

function createImage(
  id: string,
  title: string,
  description: string,
  alt: string,
  width: number,
  height: number,
  widths: readonly number[]
): GalleryImage {
  return {
    id,
    title,
    description,
    alt,
    width,
    height,
    src: `${BASE}/${id}-${width}.webp`,
    thumbnail: `${BASE}/${id}-240.webp`,
    srcSet: widths
      .map((size) => `${BASE}/${id}-${size}.webp ${size}w`)
      .join(", "),
  };
}

export const todoGallery: GalleryImage[] = [
  createImage(
    "01-overview",
    "Application Overview",
    "A lightweight task management application with a task creation form, priority selection, and a list of pending tasks.",
    "To Do List desktop interface showing the task form and tasks with high, medium, and low priorities.",
    1440,
    1080,
    [480, 1440]
  ),

  createImage(
    "02-task-management",
    "Task Management",
    "Organized pending and completed task lists with priority indicators, completion controls, and individual task deletion.",
    "To Do List desktop interface displaying three pending tasks and two completed tasks.",
    1440,
    1080,
    [480, 1440]
  ),

  createImage(
    "03-mobile-layout",
    "Responsive Mobile Layout",
    "A responsive mobile interface with flexible task cards, readable priority indicators, and accessible form controls.",
    "Full-page mobile screenshot of To Do List showing its task form, pending tasks, and completed tasks.",
    780,
    3060,
    [780]
  ),
];
