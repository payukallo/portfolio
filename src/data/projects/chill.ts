import type { Project } from "../../types/project";
import { chillGallery } from "../chillGallery";

export const chillProject: Project = {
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
};
