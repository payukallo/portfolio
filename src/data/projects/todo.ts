import type { Project } from "../../types/project";
import { todoGallery } from "../todoGallery";

export const todoProject: Project = {
  slug: "to-do-list",
  title: "To Do List",
  subtitle: "Task Management Web Application",
  description:
    "A lightweight, responsive task management application built with vanilla JavaScript, featuring priority-based task organization, persistent browser storage, secure DOM rendering, and accessible user interactions.",

  technologies: ["HTML", "CSS", "JavaScript"],

  features: [
    "Task Creation & Management",
    "Three Priority Levels",
    "Task Completion & Restoration",
    "Individual Task Deletion",
    "Delete All Confirmation",
    "LocalStorage Persistence",
    "Input & Data Validation",
    "Safe DOM Rendering",
    "Responsive Design",
    "Keyboard Accessibility",
  ],

  githubUrl: "https://github.com/payukallo/mission-basic-4",
  demoUrl: "https://to-do-list-puce-sigma-78.vercel.app/",

  imageUrl: todoGallery[0].src,
  featuredImageUrl: todoGallery[0].src,

  featured: true,
  gallery: todoGallery,

  sections: [
    {
      id: "objectives",
      title: "Project Objectives",
      description:
        "Develop a lightweight and practical task management application using core web technologies, without relying on frameworks or external runtime dependencies.",
      items: [
        "Practice fundamental frontend development.",
        "Implement interactive task management.",
        "Maintain simplicity and usability.",
        "Improve application reliability through targeted testing.",
      ],
    },

    {
      id: "frontend",
      title: "Frontend Development",
      description:
        "The application uses semantic HTML, responsive CSS, and vanilla JavaScript to provide an interactive and adaptable user interface.",
      items: [
        "Semantic HTML and labeled form controls.",
        "Responsive Flexbox and CSS Grid layouts.",
        "Dynamic DOM manipulation.",
        "Keyboard navigation and visible focus indicators.",
        "Responsive verification from 320px to 1440px.",
      ],
    },

    {
      id: "task-management",
      title: "Task Management",
      description:
        "Tasks are organized into pending and completed lists with three priority levels and individual creation timestamps.",
      items: [
        "Create tasks with Low, Medium, or High priority.",
        "Mark tasks as completed or restore them.",
        "Delete individual tasks.",
        "Confirm before deleting all tasks.",
        "Preserve unique identifiers for individual tasks.",
      ],
    },

    {
      id: "persistence",
      title: "Data Persistence",
      description:
        "Task data is stored locally in the browser using LocalStorage, preserving task content, priorities, timestamps, and completion status across page reloads.",
      items: [
        "Persistent browser-based storage.",
        "JSON serialization and deserialization.",
        "Stored task structure validation.",
        "Duplicate identifier detection.",
        "Graceful handling of storage failures.",
        "No backend or external database required.",
      ],
    },

    {
      id: "security",
      title: "Security & Validation",
      description:
        "The application applies safe DOM rendering and input validation to protect task integrity and prevent user-provided markup from being interpreted as active HTML.",
      items: [
        "Safe rendering using textContent.",
        "Whitespace-only input rejection.",
        "Maximum task length of 500 characters.",
        "Allowed priority validation.",
        "Unique task identifier generation.",
        "Corrupted storage protection.",
      ],
    },

    {
      id: "testing",
      title: "Testing & Performance",
      description:
        "The application was reviewed and improved through incremental static, functional, security, persistence, responsive, accessibility, and performance checks. As of December 9, 2026, the documented results recorded a cumulative total of 140 passed checks.",
      items: [
        "25/25 security and persistence checks passed.",
        "All eight original baseline issues resolved.",
        "Responsive verification across six viewport widths.",
        "No automated axe WCAG A/AA violations at 390px and 1440px after correction.",
        "Median mobile LCP and FCP of 428 ms in three local throttled measurements.",
        "Maximum measured CLS of 0.",
        "Application source size of 15.10 KiB.",
        "Zero external network requests in the local benchmark.",
        "No external runtime dependencies.",
        "Successfully deployed to Vercel.",
        "All three production application files matched the verified GitHub release.",
        "10/10 production browser smoke checks passed.",
      ],
    },
  ],

  architecture: [
    {
      title: "Presentation Layer",
      description:
        "Semantic document structure, responsive layout, form controls, task cards, and accessible visual feedback.",
      technologies: ["HTML", "CSS"],
    },
    {
      title: "Application Logic",
      description:
        "Task state management, input validation, unique identifiers, event handling, and safe DOM rendering.",
      technologies: ["JavaScript"],
    },
    {
      title: "Browser Storage",
      description:
        "LocalStorage persistence with JSON serialization, stored data validation, and storage failure handling.",
      technologies: ["JavaScript", "LocalStorage"],
    },
  ],
};
