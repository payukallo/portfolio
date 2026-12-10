import { useEffect, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { useLocation } from "react-router-dom";

export function useNavbar() {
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

  function handleKeyDown(
    event: KeyboardEvent<HTMLElement>
  ) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();

      document.getElementById("portfolio-menu-toggle")?.focus();
    }
  }

  function toggleMenu() {
    setMenuOpen((open) => !open);
  }

  function handleContactClick(
    event: MouseEvent<HTMLAnchorElement>
  ) {
    event.preventDefault();
    scrollToContact();
  }

  return {
    isHome,
    isAbout,
    projectActive,
    contactVisible,
    menuOpen,
    closeMenu,
    toggleMenu,
    handleKeyDown,
    handleContactClick,
  };
}
