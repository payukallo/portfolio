import { Link } from "react-router-dom";
import { FaGithub, FaGlobe, FaArrowUpRightFromSquare } from "react-icons/fa6";

import type { Project } from "../../types/project";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { TechBadge } from "../common/TechBadge";

interface FeaturedProjectCardProps {
  project: Project;
  index?: number;
}

const motionVariants = [
  "left",
  "right",
  "scale",
  "mask",
  "up",
  "blur",
] as const;

const layoutVariants = [
  "bento-span-7",
  "bento-span-5 bento-offset",
  "bento-span-5 bento-offset",
  "bento-span-7",
  "bento-span-8",
  "bento-span-4 bento-offset",
] as const;

export function FeaturedProjectCard({
  project,
  index = 0,
}: FeaturedProjectCardProps) {
  const detailUrl = `/projects/${encodeURIComponent(project.slug)}`;

  const motion = motionVariants[index % motionVariants.length];

  const layout = layoutVariants[index % layoutVariants.length];

  return (
    <article
      className={`featured-project-card bento-card ${layout}`}
      data-reveal="up"
      data-bento-motion={motion}
      data-reveal-delay={(index % 2) * 120}
    >
      <Link
        className="portfolio-featured-image bento-project-image"
        to={detailUrl}
        aria-label={`View ${project.title} details`}
      >
        <ProjectThumbnail
          project={project}
          imageUrl={project.featuredImageUrl ?? project.imageUrl}
        />
      </Link>

      <div className="featured-project-content">
        <h3 className="project-title">
          <Link className="bento-project-title-link" to={detailUrl}>
            <span>{project.title}</span>

            <FaArrowUpRightFromSquare aria-hidden="true" />
          </Link>
        </h3>

        <p className="project-subtitle">{project.subtitle}</p>

        <p className="project-description">{project.description}</p>

        <div
          className="tech-list"
          role="group"
          aria-label={`${project.title} technologies`}
        >
          {project.technologies.map((technology) => (
            <TechBadge key={technology} technology={technology} />
          ))}
        </div>
      </div>

      <div className="bento-project-actions">
        <a
          className="bento-project-action bento-code-action"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code (opens in a new tab)`}
        >
          <FaGithub aria-hidden="true" />

          <span>Code</span>

          <FaArrowUpRightFromSquare
            className="bento-action-arrow"
            aria-hidden="true"
          />
        </a>

        {project.demoUrl && (
          <a
            className="bento-project-action bento-live-action"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live website (opens in a new tab)`}
          >
            <FaGlobe aria-hidden="true" />

            <span>Live Website</span>

            <FaArrowUpRightFromSquare
              className="bento-action-arrow"
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </article>
  );
}
