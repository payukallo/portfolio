import { Link } from "react-router-dom";
import { useNavbar } from "../components/hooks/useNavbar";
import { FaArrowUpRightFromSquare, FaBars, FaXmark } from "react-icons/fa6";
import { cvUrl } from "../data/cv";

export function Navbar() {
  const {
    isHome,
    isAbout,
    projectActive,
    contactVisible,
    menuOpen,
    closeMenu,
    toggleMenu,
    handleKeyDown,
    handleContactClick,
  } = useNavbar();

  return (
    <header className="portfolio-navbar editorial-navbar">
      <nav
        className="container portfolio-navbar-inner"
        aria-label="Main navigation"
        onKeyDown={handleKeyDown}
      >
        <Link to="/" className="portfolio-brand" onClick={closeMenu}>
          Tommy Payuk Allo
        </Link>

        <div className="editorial-nav-controls">
          <button
            id="portfolio-menu-toggle"
            className="editorial-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="portfolio-main-menu"
            onClick={toggleMenu}
          >
            {menuOpen ? (
              <FaXmark aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>

          <div
            id="portfolio-main-menu"
            className={
              menuOpen
                ? "portfolio-nav-links editorial-menu is-open"
                : "portfolio-nav-links editorial-menu"
            }
          >
            <Link
              to="/"
              className={
                isHome && !projectActive && !contactVisible
                  ? "portfolio-nav-link active"
                  : "portfolio-nav-link"
              }
              aria-current={
                isHome && !projectActive && !contactVisible ? "page" : undefined
              }
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              to="/#project"
              className={
                projectActive
                  ? "portfolio-nav-link active"
                  : "portfolio-nav-link"
              }
              aria-current={projectActive ? "location" : undefined}
              onClick={closeMenu}
            >
              Projects
            </Link>

            <a
              href="#contact"
              className={
                contactVisible
                  ? "portfolio-nav-link active"
                  : "portfolio-nav-link"
              }
              aria-current={contactVisible ? "location" : undefined}
              onClick={handleContactClick}
            >
              Contact
            </a>

            <Link
              to="/about"
              className={
                isAbout && !contactVisible
                  ? "portfolio-nav-link active"
                  : "portfolio-nav-link"
              }
              aria-current={isAbout && !contactVisible ? "page" : undefined}
              onClick={closeMenu}
            >
              About
            </Link>
          </div>

          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-nav-link portfolio-cv-link editorial-cv"
              aria-label="View CV (PDF, opens in a new tab)"
              onClick={closeMenu}
            >
              <span>View CV</span>

              <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          ) : (
            <span
              className="portfolio-nav-link portfolio-cv-link editorial-cv cv-pending"
              aria-disabled="true"
              title="CV is not available yet"
            >
              <span>View CV</span>

              <FaArrowUpRightFromSquare aria-hidden="true" />
            </span>
          )}
        </div>
      </nav>
    </header>
  );
}
