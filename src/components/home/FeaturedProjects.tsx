import { Container } from "../common/Container";
import { SectionTitle } from "../common/SectionTitle";
import { FeaturedProjectCard } from "../projects/FeaturedProjectCard";
import { projects } from "../../data/projects";

export function FeaturedProjects() {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      className="page-section featured-projects-section"
      aria-label="Projects"
    >
      <Container>
        <div data-reveal="up" data-reveal-once>
          <SectionTitle title="Projects" />
        </div>

        <div className="featured-project-list bento-grid bento-projects">
          {projects.map((project, index) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
