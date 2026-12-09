import { useState } from "react";
import { FaFilm } from "react-icons/fa";
import type { Project } from "../../types/project";

interface ProjectThumbnailProps {
  project: Project;
  imageUrl?: string;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
}

export function ProjectThumbnail({
  project,
  imageUrl,
  priority = false,
  srcSet,
  sizes,
}: ProjectThumbnailProps) {
  const thumbnailSrc = imageUrl ?? project.imageUrl;

  const [failedImage, setFailedImage] = useState<string | undefined>();

  const showImage = thumbnailSrc && failedImage !== thumbnailSrc;

  return (
    <div className="project-thumbnail">
      {showImage ? (
        <img
          srcSet={srcSet}
          sizes={sizes}
          src={thumbnailSrc}
          alt={`${project.title} application preview`}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailedImage(thumbnailSrc)}
        />
      ) : (
        <div className="project-thumbnail-placeholder">
          <FaFilm size={32} aria-hidden="true" />

          <span className="project-thumbnail-title">{project.title}</span>

          <span className="project-thumbnail-subtitle">{project.subtitle}</span>
        </div>
      )}
    </div>
  );
}
