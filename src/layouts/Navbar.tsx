import { useEffect, useState } from "react";

import { Link, useLocation } from "react-router-dom";

import { FaArrowUpRightFromSquare, FaBars, FaXmark } from "react-icons/fa6";

import { cvUrl } from "../data/cv";

export function Navbar() {
  const location = useLocation();

  const [projectVisible, setProjectVisible] = useState(false);

  const [contactVisible, setContactVisible] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = location.pathname === "/";
  const isAbout = location.pathname === "/about";

  const isProjectDetail = location.pathname.startsWith("/projects/");

  useEffect(() => {
    function updateNavigation() {
      const navbarHeight =
        document.querySelector(".portfolio-navbar")?.getBoundingClientRect()
          .height ?? 72;

      const project = document.getElementById("project");

      const contact = document.getElementById("contact");

      const projectRect = project?.getBoundingClientRect();

      const contactRect = contact?.getBoundingClientRect();

      const offset = navbarHeight + 32;

      setProjectVisible(
        Boolean(
          projectRect &&
          projectRect.top <= offset &&
          projectRect.bottom > offset
        )
      );

      setContactVisible(
        Boolean(
          contactRect &&
          contactRect.top < window.innerHeight * 0.65 &&
          contactRect.bottom > navbarHeight
        )
      );
    }

    updateNavigation();

    window.addEventListener("scroll", updateNavigation, { passive: true });

    window.addEventListener("resize", updateNavigation);

    return () => {
      window.removeEventListener("scroll", updateNavigation);

      window.removeEventListener("resize", updateNavigation);
    };
  }, [location.pathname, location.key]);

  const projectActive =
    !contactVisible && (isProjectDetail || (isHome && projectVisible));

  function closeMenu() {
    setMenuOpen(false);
  }

  function scrollToContact() {
    closeMenu();

    const contact = document.getElementById("contact");

    if (!contact) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    contact.focus({ preventScroll: true });

    contact.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <header className="portfolio-navbar editorial-navbar">
      <nav
        className="container portfolio-navbar-inner"
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            closeMenu();

            document.getElementById("portfolio-menu-toggle")?.focus();
          }
        }}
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
            onClick={() => {
              setMenuOpen((open) => !open);
            }}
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
              onClick={(event) => {
                event.preventDefault();
                scrollToContact();
              }}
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
