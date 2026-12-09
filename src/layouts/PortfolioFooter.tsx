import { Link } from "react-router-dom";

import { FaArrowUpRightFromSquare, FaArrowUp } from "react-icons/fa6";

import { profile } from "../data/profile";
import { projects } from "../data/projects";

const copyrightYear = new Date().getFullYear();

export function PortfolioFooter() {
  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .querySelector<HTMLElement>(".portfolio-brand")
      ?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <>
      <footer
        id="contact"
        className="portfolio-footer editorial-footer"
        aria-labelledby="editorial-contact-title"
        tabIndex={-1}
      >
        <div className="container">
          <section className="editorial-contact">
            <p
              className="editorial-contact-eyebrow"
              data-reveal="up"
              data-bento-motion="fade"
            >
              <span className="editorial-availability-dot" aria-hidden="true" />
              OPEN TO NEW OPPORTUNITIES
            </p>

            <h2
              id="editorial-contact-title"
              className="editorial-contact-title"
              data-reveal="up"
              data-bento-motion="up"
              data-reveal-delay="120"
            >
              Let's work together.
            </h2>

            <div className="editorial-contact-description-row">
              <p
                className="editorial-contact-description"
                data-reveal="up"
                data-bento-motion="up"
                data-reveal-delay="240"
              >
                Have a project in mind or an opportunity to collaborate? I'd
                love to hear from you.
              </p>
              <button
                type="button"
                className="editorial-back-to-top contact-back-to-top"
                onClick={scrollToTop}
                aria-label="Back to top"
              >
                <span>Back to top</span>
                <FaArrowUp aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>

        <div className="editorial-footer-band">
          <div className="container">
            <div
              className="editorial-footer-bar"
              data-reveal="up"
              data-bento-motion="up"
              data-reveal-delay="120"
            >
              {/* LEFT: CONTACT */}

              <div className="editorial-footer-column">
                <h3 className="editorial-footer-heading">Get in touch</h3>

                <div
                  className="editorial-social-links"
                  role="group"
                  aria-label="Social and contact links"
                >
                  <a
                    className="editorial-footer-link"
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                    <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>

                  {profile.linkedinUrl && (
                    <a
                      className="editorial-footer-link"
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}

                  {profile.email && (
                    <a
                      className="editorial-footer-link"
                      href={`mailto:${profile.email}`}
                    >
                      Email
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* CENTER: PROJECTS */}

              <div className="editorial-footer-column">
                <h3 className="editorial-footer-heading">Projects</h3>

                <div
                  className="editorial-project-links"
                  role="group"
                  aria-label="Project links"
                >
                  {projects.map((project) => (
                    <Link
                      className="editorial-footer-link"
                      key={project.slug}
                      to={`/projects/${encodeURIComponent(project.slug)}`}
                    >
                      {project.title}
                    </Link>
                  ))}
                </div>
              </div>

              {/* RIGHT: IDENTITY & COPYRIGHT */}

              <div className="editorial-footer-column editorial-footer-identity">
                <Link to="/" className="editorial-footer-brand">
                  {profile.name}
                </Link>

                <p className="editorial-copyright">
                  © {copyrightYear} {profile.name}.
                  <br />
                  All Rights Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
