export function normalizePath(path) {
  return path.replace(/\/+$/, "") || "/";
}

export function getSeo(config, pathname, origin = "") {
  const path = normalizePath(pathname);

  const known = Object.prototype.hasOwnProperty.call(config.pages, path);

  const metadata = known ? config.pages[path] : config.notFound;

  const indexable = known && Boolean(origin);

  const absolute = (value) =>
    origin ? new URL(value, origin).href : undefined;

  const canonical = indexable ? absolute(path) : undefined;

  const image =
    indexable && typeof metadata.image === "string"
      ? absolute(metadata.image)
      : undefined;

  const personId = origin ? `${origin}/#person` : undefined;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: config.name,
    jobTitle: config.role,
    sameAs: config.sameAs,
    url: absolute("/about"),
  };

  let structuredData = null;

  if (path === "/") {
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        person,
        {
          "@type": "WebSite",
          name: `${config.name} — Portfolio`,
          url: absolute("/"),
          inLanguage: config.language,
          author: personId ? { "@id": personId } : person,
        },
      ],
    };
  } else if (path === "/about") {
    structuredData = {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: absolute(path),
      mainEntity: person,
    };
  } else if (known && metadata.application) {
    structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: metadata.application.name,
      description: metadata.description,
      applicationCategory: metadata.application.category,
      operatingSystem: metadata.application.operatingSystem,
      url: metadata.application.applicationUrl.startsWith("/")
        ? absolute(metadata.application.applicationUrl)
        : metadata.application.applicationUrl,
      mainEntityOfPage: absolute(path),
      creator: person,
    };
  }

  return {
    title: metadata.title,
    language: config.language,
    canonical,

    names: {
      description: metadata.description,
      author: config.name,

      robots: indexable ? "index, follow" : "noindex, follow",

      "twitter:card": known ? "summary_large_image" : undefined,

      "twitter:title": known ? metadata.title : undefined,

      "twitter:description": known ? metadata.description : undefined,

      "twitter:image": image,
    },

    properties: {
      "og:title": metadata.title,
      "og:description": metadata.description,
      "og:type": "website",
      "og:locale": config.locale,
      "og:site_name": `${config.name} — Portfolio`,
      "og:url": canonical,
      "og:image": image,
      "og:image:width": image ? "1200" : undefined,
      "og:image:height": image ? "630" : undefined,
      "og:image:type": image ? "image/jpeg" : undefined,
      "og:image:alt": image ? metadata.title : undefined,
    },

    structuredData,
  };
}
