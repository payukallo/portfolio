import { Container } from "../common/Container";
import { TechBadge } from "../common/TechBadge";
import { profile } from "../../data/profile";

export function HeroSection() {
  return (
    <section
      className="hero-section fullscreen-section"
      data-visible-motion="hero"
      aria-labelledby="hero-title"
    >
      <Container className="hero-content">
        <p className="portfolio-hero-intro" data-reveal="up">
          HELLO, I'M
        </p>
        <h1
          id="hero-title"
          className="hero-name"
          data-reveal="up"
          data-reveal-delay="100"
        >
          {profile.name}
        </h1>

        <p className="hero-role" data-reveal="up" data-reveal-delay="200">
          {profile.role}
        </p>

        <p
          className="hero-description"
          data-reveal="up"
          data-reveal-delay="300"
        >
          {profile.description}
        </p>

        <div
          className="tech-list hero-technologies"
          data-reveal="up"
          data-reveal-delay="400"
          role="group"
          aria-label="Technology stack"
        >
          {profile.technologies.map((technology) => (
            <TechBadge key={technology} technology={technology} />
          ))}
        </div>
        <a
          href="/#project"
          className="portfolio-scroll-indicator"
          data-reveal="up"
          data-reveal-delay="500"
        >
          <span>SCROLL TO EXPLORE</span>

          <span className="portfolio-scroll-arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </Container>
    </section>
  );
}
