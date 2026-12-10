import type { Project } from "../types/project";
import { chillGallery } from "./chillGallery";
import { todoGallery } from "./todoGallery";
import { portfolioGallery } from "./portfolioGallery";

export const projects: Project[] = [
  {
    slug: "chill",
    gallery: chillGallery,
    title: "CHILL Project",
    subtitle: "Movie & Series Streaming Platform",
    description:
      "A full-featured streaming platform to watch movies and series, built with a modern tech stack and a focus on great user experience.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "MySQL",
      "TiDB",
    ],
    features: [
      "Authentication & Authorization",
      "Movie & Series Catalog",
      "Search, Filter & Sorting",
      "My List",
      "Watch History",
      "Continue Watching",
      "Premium Access",
      "Admin Dashboard",
      "Rate Limiting",
      "Single Device Login",
    ],
    githubUrl: "https://github.com/payukallo/chill-project",
    featuredImageUrl: "/images/projects/chill-home.webp",
    imageUrl: "/images/projects/chill-project.webp",
    demoUrl: "https://chill-project-swart.vercel.app/",
    featured: true,
    sections: [
      {
        id: "problem",
        title: "Problem Statement",
        description:
          "Building a streaming platform that integrates movie and series catalogs, user management, premium access, and watch progress tracking into a single system.",
      },
      {
        id: "objectives",
        title: "Project Objectives",
        description:
          "Developing a modular, responsive, secure, and maintainable full stack application.",
        items: [
          "Integrate the frontend, backend, and database.",
          "Implement user authentication and authorization.",
          "Provide a seamless viewing experience.",
          "Maintain data security and consistency.",
        ],
      },
      {
        id: "frontend",
        title: "Frontend Development",
        description:
          "The frontend is built with React, TypeScript, and Vite using a reusable component architecture.",
        items: [
          "Responsive user interface.",
          "Movie and series catalogs.",
          "Search, filtering, and sorting.",
          "Video player and episode selection.",
          "Protected routes and admin routes.",
          "Axios API integration.",
        ],
      },
      {
        id: "backend",
        title: "Backend Development",
        description:
          "The backend uses Node.js and Express to provide REST APIs with a clear separation of responsibilities across application layers.",
        items: [
          "Routing, middleware, controllers, and models.",
          "Request validation and error handling.",
          "Parameterized SQL queries.",
          "Catalog management.",
          "Subscription management and premium authorization.",
        ],
      },
      {
        id: "database",
        title: "Database Design",
        description:
          "A relational database using MySQL and TiDB provides structured application data storage.",
        items: [
          "Users and authentication data.",
          "Movies, series, episodes, and genres.",
          "My List and subscriptions.",
          "Watch history and progress sessions.",
          "Foreign keys, unique constraints, and indexes.",
          "Database transactions.",
        ],
      },
      {
        id: "security",
        title: "Authentication & Security",
        description:
          "Implementing security mechanisms to protect user accounts, API endpoints, and content access.",
        items: [
          "JWT authentication.",
          "Password hashing.",
          "Role-based access control.",
          "Single device login.",
          "Email verification and password recovery.",
          "Identity-based and account-based rate limiting.",
          "Upstash Redis integration.",
          "Premium playback authorization.",
        ],
      },
      {
        id: "watch-history",
        title: "Watch History & Continue Watching",
        description:
          "Tracking user watch progress so movies and episodes can be resumed from the last playback position.",
        items: [
          "Periodic watch progress updates.",
          "Movie and episode progress isolation.",
          "Session-based progress tracking.",
          "Sequence validation.",
          "Active session takeover.",
          "Completed playback and replay handling.",
          "Next episode continuation.",
        ],
      },
      {
        id: "premium",
        title: "Subscription & Premium Access",
        description:
          "Managing content access based on the user's subscription status through backend validation.",
        items: [
          "Free and premium content.",
          "Subscription status validation.",
          "Protected premium playback.",
          "Server-side access enforcement.",
        ],
      },
      {
        id: "testing",
        title: "Testing & Quality Assurance",
        description:
          "Testing was conducted incrementally, focusing on security, integration, and core functionality. As of December 1, 2026, the documented results recorded a cumulative total of 515 passed checks.",
        items: [
          "Authentication and authorization testing.",
          "Rate limiting integration testing.",
          "Catalog and admin regression testing.",
          "My List and subscription testing.",
          "Watch history sequence and session testing.",
          "Frontend session management testing.",
          "Catalog query regression testing.",
        ],
      },
      {
        id: "learning",
        title: "Key Takeaways",
        description:
          "Developing CHILL provided hands-on experience in building an end-to-end application while reinforcing the importance of security, software architecture, and software quality.",
        items: [
          "Full stack application development.",
          "Database modeling and data integrity.",
          "API design and security.",
          "Debugging and regression testing.",
          "Version control and deployment.",
        ],
      },
    ],
    architecture: [
      {
        title: "Frontend",
        description:
          "User interface, routing, video player, and API integration.",
        technologies: ["React", "TypeScript", "Vite"],
      },
      {
        title: "Backend",
        description:
          "REST APIs, authentication, authorization, and business logic.",
        technologies: ["Node.js", "Express", "JWT"],
      },
      {
        title: "Database",
        description: "Relational data storage and transactional operations.",
        technologies: ["MySQL", "TiDB", "SQL"],
      },
    ],
  },
  {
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
  },
  {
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
          "The frontend uses React, TypeScript, and Vite with reusable components, centralized project data, and dynamic routing.",
        items: [
          "Reusable project cards and detail pages.",
          "Type-safe project and gallery interfaces.",
          "Dynamic project routing with React Router.",
          "Centralized profile and project data.",
          "Shared navigation and layout components.",
          "Separation of components, styles, and data.",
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
          "As of December 10, 2026, the documented portfolio verification recorded a cumulative total of 973 passed checks, including application development, initial production verification, unused CSS cleanup, CSS architecture refactoring, 13 pixel-identical visual regression scenarios, final local verification, documentation updates, and release security review.",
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
          "Byte-identical JavaScript and CSS after formatting.",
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
          "Dynamic routing, reusable components, typed project data, interactive galleries, and viewport-aware behavior.",
        technologies: ["React", "React Router", "TypeScript"],
      },
      {
        title: "Build & SEO Layer",
        description:
          "TypeScript compilation, production bundling, static metadata generation, and preparation for static website hosting.",
        technologies: ["Vite", "TypeScript", "JavaScript"],
      },
    ],
  },
];

export const getFeaturedProjects = () =>
  projects.filter((project) => project.featured);

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
