import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";
import { HomePage } from "../pages/HomePage";
import { ProjectDetailPage } from "../pages/ProjectDetailPage";
import PortfolioAboutPage from "../pages/PortfolioAboutPage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />

          <Route path="about" element={<PortfolioAboutPage />} />

          <Route path="projects/:slug" element={<ProjectDetailPage />} />

          {/* Compatibility redirects */}

          <Route
            path="projects"
            element={<Navigate to="/#project" replace />}
          />

          <Route
            path="skills"
            element={<Navigate to="/about#skills" replace />}
          />

          <Route path="contact" element={<Navigate to="/#contact" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
