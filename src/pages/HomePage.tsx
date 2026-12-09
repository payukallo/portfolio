import { HeroSection } from "../components/home/HeroSection";
import { FeaturedProjects } from "../components/home/FeaturedProjects";

import "../assets/styles/home.css";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <div id="project" className="portfolio-scroll-section">
        <FeaturedProjects />
      </div>
    </>
  );
}
