import { AnimatedTestCounter } from "../components/common/AnimatedTestCounter";
import { Link, useParams } from "react-router-dom";

import {
  FaArrowLeft,
  FaArrowDown,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import { Container } from "../components/common/Container";
import { SectionTitle } from "../components/common/SectionTitle";
import { TechBadge } from "../components/common/TechBadge";
import { ProjectThumbnail } from "../components/projects/ProjectThumbnail";
import { ProjectGallery } from "../components/projects/ProjectGallery";

import { getProjectBySlug } from "../data/projects";
import { NotFoundPage } from "./NotFoundPage";

import "../assets/styles/projectDetail.css";

export function ProjectDetailPage() {
  const { slug } = useParams();

  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <article className="page-section project-detail">
      <Container className="project-detail-content">
        <Link
          className="project-back-link"
          data-reveal="up"
          data-reveal-delay="0"
          to="/#project"
        >
          <FaArrowLeft aria-hidden="true" />
          <span>Back to Project</span>
        </Link>

        <header
          className="project-detail-header"
          data-reveal="up"
          data-reveal-delay="100"
        >
          <h1 className="project-detail-title">{project.title}</h1>

          <p className="project-detail-subtitle">{project.subtitle}</p>
        </header>

        <div
          className="project-detail-preview"
          data-reveal="zoom"
          data-reveal-delay="100"
        >
          {project.gallery?.length ? (
            <ProjectGallery key={project.slug} images={project.gallery} />
          ) : (
            <ProjectThumbnail
              project={project}
              imageUrl={project.imageUrl}
              priority
              srcSet={
                project.imageUrl === "/images/projects/chill-project.webp"
                  ? [
                      "/images/projects/chill-project-480.webp 480w",
                      "/images/projects/chill-project-640.webp 640w",
                      "/images/projects/chill-project-800.webp 800w",
                      "/images/projects/chill-project-960.webp 960w",
                      "/images/projects/chill-project-1200.webp 1200w",
                      "/images/projects/chill-project.webp 1448w",
                    ].join(", ")
                  : undefined
              }
              sizes={
                project.imageUrl === "/images/projects/chill-project.webp"
                  ? "(max-width: 768px) calc(100vw - 34px), calc(100vw - 50px)"
                  : undefined
              }
            />
          )}
        </div>

        <div
          className="tech-list"
          data-reveal="up"
          data-reveal-delay="100"
          role="group"
          aria-label="Project technologies"
        >
          {project.technologies.map((technology) => (
            <TechBadge key={technology} technology={technology} />
          ))}
        </div>

        <div
          className="project-detail-links"
          data-reveal="up"
          data-reveal-delay="0"
        >
          <a
            className="social-link"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" />
            <span>Code</span>
          </a>

          {project.demoUrl && (
            <a
              className="social-link"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaExternalLinkAlt aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>

        <section className="detail-overview">
          <div data-reveal="up">
            <SectionTitle title="Project Overview" />
          </div>

          <p data-reveal="up">{project.description}</p>
        </section>

        <section aria-label="Key Features">
          <div data-reveal="up">
            <SectionTitle title="Key Features" />
          </div>

          <div className="project-feature-list">
            {project.features.map((feature, index) => (
              <span
                className="project-feature"
                key={feature}
                data-reveal="up"
                data-reveal-delay={(index % 4) * 100}
              >
                {feature}
              </span>
            ))}
          </div>
        </section>

        {project.sections && project.sections.length > 0 && (
          <div className="project-detail-grid bento-grid bento-detail">
            {project.sections.map((section, index) => (
              <section
                className={
                  section.id === "testing"
                    ? "project-detail-card bento-card bento-testing-card"
                    : "project-detail-card bento-card"
                }
                data-reveal="up"
                data-bento-motion={
                  section.id === "testing"
                    ? "blur"
                    : ["left", "right", "scale", "mask", "up", "blur"][
                        index % 6
                      ]
                }
                data-reveal-delay={(index % 2) * 120}
                key={section.id}
                id={section.id}
              >
                <h2>{section.title}</h2>

                {section.id === "testing" && (
                  <AnimatedTestCounter description={section.description} />
                )}

                <p>{section.description}</p>

                {section.items && section.items.length > 0 && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}

        {project.architecture && project.architecture.length > 0 && (
          <section aria-label="System Architecture">
            <div data-reveal="up">
              <SectionTitle title="System Architecture" />
            </div>

            <div className="architecture-stack">
              {project.architecture.map((layer, index) => (
                <div className="architecture-step" key={layer.title}>
                  {index > 0 && (
                    <div
                      className="portfolio-architecture-connector"
                      data-reveal="up"
                      data-visible-motion="architecture"
                      aria-hidden="true"
                    >
                      <span className="portfolio-architecture-track">
                        <span className="portfolio-architecture-pulse" />
                      </span>

                      <FaArrowDown
                        className="architecture-arrow"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  <div className="architecture-layer" data-reveal="up">
                    <h3>{layer.title}</h3>

                    <p>{layer.description}</p>

                    <div className="tech-list">
                      {layer.technologies.map((technology) => (
                        <TechBadge key={technology} technology={technology} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <Link
          className="project-back-link"
          data-reveal="up"
          data-reveal-delay="0"
          to="/#project"
        >
          <FaArrowLeft aria-hidden="true" />
          <span>Back to Project</span>
        </Link>
      </Container>
    </article>
  );
}
