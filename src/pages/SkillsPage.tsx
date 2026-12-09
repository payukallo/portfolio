import { Container } from "../components/common/Container";
import { SectionTitle } from "../components/common/SectionTitle";
import { SkillCard } from "../components/skills/SkillCard";

import { skills } from "../data/skills";

import "../assets/styles/skills.css";

export function SkillsPage() {
  return (
    <section className="page-section skills-section">
      <Container>
        <div data-reveal="up">
          <SectionTitle as="h2" title="Skills & Tech Stack" />
        </div>

        <div className="skills-grid bento-grid bento-skills">
          {skills.map((group, index) => (
            <SkillCard
              key={group.id}
              group={group}
              revealDelay={(index % 2) * 120}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
