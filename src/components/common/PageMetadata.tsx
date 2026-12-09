import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import seo from "../../data/seo.json";
import { getSeo } from "../../data/seo-core.mjs";

function updateMeta(
  attribute: "name" | "property",
  key: string,
  content?: string
) {
  const selector = `meta[${attribute}="${key}"]`;

  const existing = Array.from(
    document.head.querySelectorAll<HTMLMetaElement>(selector)
  );

  if (!content) {
    existing.forEach((element) => element.remove());
    return;
  }

  const element = existing.shift() ?? document.createElement("meta");

  element.setAttribute(attribute, key);
  element.content = content;

  if (!element.isConnected) {
    document.head.appendChild(element);
  }

  existing.forEach((duplicate) => duplicate.remove());
}

function updateCanonical(url?: string) {
  document.head
    .querySelectorAll('link[rel="canonical"]')
    .forEach((element) => element.remove());

  if (!url) return;

  const element = document.createElement("link");

  element.rel = "canonical";
  element.href = url;

  document.head.appendChild(element);
}

export function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const origin =
      document.head.querySelector<HTMLMetaElement>(
        'meta[name="portfolio-site-origin"]'
      )?.content || "";

    const metadata = getSeo(seo, pathname, origin);

    document.title = metadata.title;
    document.documentElement.lang = metadata.language;

    for (const [key, content] of Object.entries(metadata.names)) {
      updateMeta("name", key, content);
    }

    for (const [key, content] of Object.entries(metadata.properties)) {
      updateMeta("property", key, content);
    }

    updateCanonical(metadata.canonical);

    document.head
      .querySelectorAll("script[data-portfolio-seo]")
      .forEach((element) => element.remove());

    if (metadata.structuredData) {
      const script = document.createElement("script");

      script.type = "application/ld+json";

      script.setAttribute("data-portfolio-seo", "");

      script.textContent = JSON.stringify(metadata.structuredData);

      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
