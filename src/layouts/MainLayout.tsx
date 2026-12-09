import { useScrollReveal } from "../components/hooks/useScrollReveal";
import { PortfolioFooter } from "./PortfolioFooter";
import { Outlet, useLocation } from "react-router-dom";

import { Navbar } from "./Navbar";
import { ScrollToTop } from "../components/common/ScrollToTop";
import { PageMetadata } from "../components/common/PageMetadata";

import "../assets/styles/layout.css";
import "../assets/styles/accessibility.css";

export function MainLayout() {
  const { pathname } = useLocation();

  useScrollReveal(pathname);

  const isHome = pathname === "/";

  return (
    <>
      <ScrollToTop />
      <PageMetadata />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className={isHome ? "main-content main-content--home" : "main-content"}
      >
        <Outlet />
      </main>

      <PortfolioFooter />
    </>
  );
}
