import type { IconType } from "react-icons";

import { FaGraduationCap, FaBriefcase, FaCode } from "react-icons/fa";

import { Container } from "../components/common/Container";
import { SectionTitle } from "../components/common/SectionTitle";

import { profile } from "../data/profile";

import "../assets/styles/about.css";

const experienceIcons: Record<string, IconType> = {
  education: FaGraduationCap,
  professional: FaBriefcase,
  bootcamp: FaCode,
};

export function AboutPage() {
  return (
    <section className="page-section about-section">
      <Container className="about-container">
        <div data-reveal="up">
          <SectionTitle as="h1" title="About Me" />
        </div>

        <div className="about-profile">
          <h2 className="about-name" data-reveal="up" data-reveal-delay="100">
            {profile.name}
          </h2>

          <p className="about-role" data-reveal="up" data-reveal-delay="200">
            {profile.role}
          </p>

          <p
            className="about-description"
            data-reveal="up"
            data-reveal-delay="300"
          >
            {profile.about}
          </p>
        </div>

        <h2 className="portfolio-section-title" data-reveal="up">
          Education &amp; Experience
        </h2>

        <div className="about-experiences bento-grid bento-experiences">
          {profile.experiences.map((experience, index) => {
            const Icon = experienceIcons[experience.id] ?? FaCode;

            return (
              <article
                className="about-card bento-card"
                data-reveal="up"
                data-bento-motion={
                  ["left", "right", "scale", "blur"][index % 4]
                }
                data-reveal-delay={(index % 2) * 120}
                key={experience.id}
              >
                <div className="about-card-icon">
                  <Icon size={24} aria-hidden="true" focusable="false" />
                </div>

                <div className="about-card-content">
                  <h3>{experience.title}</h3>

                  <p className="about-organization">
                    {experience.organization}
                  </p>

                  <p className="about-card-description">
                    {experience.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
