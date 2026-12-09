import { AboutPage } from "./AboutPage";
import { SkillsPage } from "./SkillsPage";

export default function PortfolioAboutPage() {
  return (
    <>
      <AboutPage />

      <section
        className="page-section portfolio-values"
        aria-labelledby="personal-values-title"
      >
        <div className="container">
          <h2
            id="personal-values-title"
            className="portfolio-section-title"
            data-reveal="up"
            data-reveal-delay="0"
          >
            Personal Values
          </h2>

          <div className="portfolio-values-list bento-grid bento-values">
            {[
              "Continuous Learning",
              "Integrity",
              "Consistency",
              "Perseverance",
            ].map((value, index) => (
              <span
                key={value}
                className="portfolio-value bento-card"
                data-reveal="up"
                data-bento-motion={["scale", "mask", "up", "blur"][index % 4]}
                data-reveal-delay={(index % 2) * 120}
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div id="skills" className="portfolio-scroll-section">
        <SkillsPage />
      </div>
    </>
  );
}
