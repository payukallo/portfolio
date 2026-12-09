import { Link } from "react-router-dom";
import type { Project } from "../../types/project";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { ProjectActions } from "./ProjectActions";
import { TechBadge } from "../common/TechBadge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const detailUrl = `/projects/${encodeURIComponent(project.slug)}`;

  return (
    <article className="project-card">
      <Link className="project-thumbnail-link" to={detailUrl}>
        <ProjectThumbnail project={project} imageUrl={project.imageUrl} />
      </Link>

      <div className="project-card-content">
        <h2 className="project-title">
          <Link to={detailUrl}>{project.title}</Link>
        </h2>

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

      <ProjectActions
        slug={project.slug}
        githubUrl={project.githubUrl}
        demoUrl={project.demoUrl}
      />
    </article>
  );
}
