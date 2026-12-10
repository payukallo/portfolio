import type { Project } from "../../types/project";
import { portfolioGallery } from "../portfolioGallery";

export const portfolioProject: Project = {
  slug: "portfolio",
  gallery: portfolioGallery,
  title: "Developer Portfolio",
  subtitle: "Responsive Developer Portfolio Website",
  description:
    "A responsive developer portfolio built with React, TypeScript, and Vite, featuring a dynamic asymmetric Bento layout, interactive project galleries, viewport-triggered animations, accessible navigation, static SEO generation, and documented software quality verification.",
  technologies: ["React", "TypeScript", "Vite", "CSS"],
  features: [
    "Dynamic Asymmetric Bento Layout",
    "Responsive Web Design",
    "Reusable Component Architecture",
    "Interactive Project Galleries",
    "Fullscreen Image Previews",
    "Scroll Reveal Repeat",
    "Reduced Motion Support",
    "Animated Test Counters",
    "Accessible Navigation",
    "Static SEO Generation",
    "Responsive WebP Images",
    "Code Formatting & Static Analysis",
    "Publication Security Review",
  ],
  githubUrl: "https://github.com/payukallo/portfolio",
  demoUrl: "https://payukallo-portfolio.vercel.app/",
  imageUrl: portfolioGallery[0].src,
  featuredImageUrl: "/images/projects/portfolio/01-home-800.webp",
  featured: true,
  sections: [
    {
      id: "problem",
      title: "Problem Statement",
      description:
        "A professional developer portfolio needs to communicate technical capabilities, project experience, engineering decisions, and software quality through a clear, accessible, and maintainable presentation.",
    },
    {
      id: "objectives",
      title: "Project Objectives",
      description:
        "Develop a professional and responsive portfolio that presents software projects through structured technical documentation and interactive visual experiences.",
      items: [
        "Showcase frontend and full stack projects.",
        "Present engineering decisions and project architecture.",
        "Provide consistent and accessible navigation.",
        "Document verified software quality.",
        "Maintain a scalable project data structure.",
        "Prepare the website for public deployment.",
      ],
    },
    {
      id: "frontend",
      title: "Frontend Architecture",
      description:
        "The frontend uses React, TypeScript, and Vite with reusable presentation components, modular typed project data, custom hooks, and dynamic routing.",
      items: [
        "Reusable project cards and detail pages.",
        "Type-safe project and gallery interfaces.",
        "Dynamic project routing with React Router.",
        "Centralized profile data and modular project definitions.",
        "Four custom hooks for navigation, galleries, scroll reveal, and counter animation.",
        "Shared navigation and layout components.",
        "Separation of presentation components, behavioral hooks, styles, and data.",
      ],
    },
    {
      id: "design-system",
      title: "Design System",
      description:
        "The visual design combines a Dynamic Asymmetric Bento layout with minimal editorial typography and consistent responsive spacing.",
      items: [
        "Asymmetric twelve-column desktop grid.",
        "Responsive single-column mobile layouts.",
        "Desktop, tablet, and mobile grid gaps.",
        "Full-viewport hero section.",
        "Full-width navigation and footer.",
        "Consistent card geometry and typography.",
        "Responsive contact section and Back to top control.",
      ],
    },
    {
      id: "animation",
      title: "Animation System",
      description:
        "Viewport-aware Scroll Reveal Repeat animations provide visual feedback as supported elements leave and re-enter the viewport.",
      items: [
        "Seven reveal animation variants.",
        "Individual animation durations.",
        "Staggered animation delays.",
        "Responsive motion adjustments.",
        "Viewport-triggered animation replay.",
        "No infinite reveal animation.",
        "Reduced-motion preference support.",
        "Animated cumulative test counters.",
      ],
    },
    {
      id: "gallery",
      title: "Interactive Gallery",
      description:
        "A reusable project gallery presents application screenshots with responsive image sources, descriptive captions, and fullscreen previews.",
      items: [
        "Responsive WebP image sources.",
        "Thumbnail-based navigation.",
        "Fullscreen image previews.",
        "Keyboard and touch navigation.",
        "Portrait and landscape image support.",
        "Image loading and fallback handling.",
        "Accessible image descriptions.",
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility",
      description:
        "Accessibility considerations are integrated into navigation, interactive controls, project galleries, and animation behavior.",
      items: [
        "Semantic HTML structure.",
        "Keyboard-accessible navigation.",
        "Visible keyboard focus indicators.",
        "Accessible control labels.",
        "Skip navigation link.",
        "Fullscreen gallery focus management.",
        "Reduced-motion preference handling.",
      ],
    },
    {
      id: "seo-performance",
      title: "SEO & Performance",
      description:
        "The portfolio uses shared metadata generation and responsive image assets to support discoverability and performance-conscious frontend development.",
      items: [
        "Route-specific page titles and descriptions.",
        "Open Graph and Twitter metadata.",
        "Structured data generation.",
        "Static HTML metadata generation.",
        "Production sitemap generation.",
        "Environment-aware indexing controls.",
        "Responsive image loading and optimization.",
        "Historical local performance benchmarks.",
      ],
    },
    {
      id: "security",
      title: "Security & Publication Readiness",
      description:
        "Pre-publication checks were performed to reduce the risk of exposing credentials, private information, and unnecessary generated files.",
      items: [
        "Environment and credential file exclusions.",
        "Pattern-based source secret scanning.",
        "Manual visual asset review.",
        "Dependency and package lock review.",
        "Generated build output exclusions.",
        "Safe external link attributes.",
        "Git repository publication preparation.",
      ],
    },
    {
      id: "testing",
      title: "Testing & Quality Assurance",
      description:
        "As of December 10, 2026, the documented portfolio verification recorded a cumulative total of 1200 passed checks, including application development, CSS optimization and refactoring, 13 pixel-identical CSS visual regression scenarios, modular project data, custom hook extraction, runtime verification, GitHub publication, and final production acceptance.",
      items: [
        "Incremental functional and integration verification.",
        "Responsive browser verification.",
        "Accessibility and reduced-motion checks.",
        "Project gallery interaction verification.",
        "Static and runtime SEO verification.",
        "Historical performance measurements.",
        "Scroll Reveal Repeat verification.",
        "Zero warnings and errors in the latest strict lint.",
        "Successful TypeScript and production build.",
        "53 runtime checks across three refactored custom hooks.",
        "Counter observer, event listener, and animation frame cleanup verification.",
        "Byte-identical local and production JavaScript and CSS assets.",
        "Final production smoke testing: 12/12 passed.",
        "Pre-publication security review.",
        "Cumulative checks rather than unique test cases.",
      ],
    },
    {
      id: "learning",
      title: "Learning Outcomes",
      description:
        "Developing the portfolio reinforced the importance of maintainable frontend architecture, accessible interactions, technical documentation, and disciplined software verification.",
      items: [
        "Reusable frontend component development.",
        "Type-safe application data modeling.",
        "Responsive layout and visual design.",
        "Animation and accessibility integration.",
        "Image optimization and gallery development.",
        "Search engine metadata implementation.",
        "Incremental software quality verification.",
        "Code formatting and publication preparation.",
      ],
    },
  ],
  architecture: [
    {
      title: "Presentation Layer",
      description:
        "Responsive interfaces, Bento layouts, navigation, project cards, and visual feedback.",
      technologies: ["React", "TypeScript", "CSS"],
    },
    {
      title: "Application & Data Layer",
      description:
        "Dynamic routing, modular typed project definitions, shared project registry, and custom hooks for navigation, gallery interactions, and viewport-aware behavior.",
      technologies: ["React", "React Router", "TypeScript"],
    },
    {
      title: "Build & SEO Layer",
      description:
        "TypeScript compilation, production bundling, static metadata generation, and preparation for static website hosting.",
      technologies: ["Vite", "TypeScript", "JavaScript"],
    },
  ],
};
