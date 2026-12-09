import { Container } from "../components/common/Container";
import { SectionTitle } from "../components/common/SectionTitle";
import { ProjectCard } from "../components/projects/ProjectCard";

import { projects } from "../data/projects";

export function ProjectsPage() {
  return (
    <section className="page-section projects-section">
      <Container>
        <SectionTitle
          as="h1"
          title="Projects"
          description="Full stack web applications I have developed."
        />

        {projects.length > 0 ? (
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <p className="projects-empty">No projects are available yet.</p>
        )}
      </Container>
    </section>
  );
}
