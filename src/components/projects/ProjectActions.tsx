import { Link } from "react-router-dom";

import { FaGithub, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";

interface ProjectActionsProps {
  slug: string;
  githubUrl: string;
  demoUrl?: string;
}

export function ProjectActions({
  slug,
  githubUrl,
  demoUrl,
}: ProjectActionsProps) {
  return (
    <div className="project-actions">
      <a
        className="project-action"
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub aria-hidden="true" />
        <span>Code</span>
      </a>

      {demoUrl && (
        <a
          className="project-action project-live-link"
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaExternalLinkAlt aria-hidden="true" />
          <span>Live Website</span>
        </a>
      )}

      <Link
        className="project-action"
        to={`/projects/${encodeURIComponent(slug)}`}
      >
        <span>View Project</span>
        <FaArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}
