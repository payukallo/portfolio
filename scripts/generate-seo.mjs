import fs from "node:fs";
import path from "node:path";

import { getSeo } from "../src/data/seo-core.mjs";

const DIST = path.resolve("dist");

const config = JSON.parse(fs.readFileSync("src/data/seo.json", "utf8"));

const raw = process.env.SITE_URL?.trim() ?? "";

let origin = "";

if (raw) {
  const url = new URL(raw);

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.port ||
    url.hostname === "localhost" ||
    !url.hostname.includes(".")
  ) {
    throw new Error("SITE_URL must be an HTTPS production origin");
  }

  origin = url.origin;
}

if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
  origin = "";
}

if (process.env.VERCEL_ENV === "production" && !origin) {
  throw new Error("SITE_URL is required for production deployment");
}

const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const meta = (attribute, key, value) =>
  value
    ? `<meta ${attribute}="${escape(key)}" content="${escape(value)}">`
    : "";

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

const cleanTemplate = template
  .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
  .replace(
    /<meta\b[^>]*(?:name|property)\s*=\s*["'](?:description|author|robots|portfolio-site-origin|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi,
    ""
  )
  .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
  .replace(/<script\b[^>]*data-portfolio-seo[^>]*>[\s\S]*?<\/script>/gi, "");

if (!/<\/head>/i.test(cleanTemplate)) {
  throw new Error("HTML head not found");
}

function render(route) {
  const result = getSeo(config, route, origin);

  const tags = [
    `<title>${escape(result.title)}</title>`,

    meta("name", "portfolio-site-origin", origin),

    ...Object.entries(result.names).map(([key, value]) =>
      meta("name", key, value)
    ),

    ...Object.entries(result.properties).map(([key, value]) =>
      meta("property", key, value)
    ),

    result.canonical
      ? `<link rel="canonical" href="${escape(result.canonical)}">`
      : "",

    result.structuredData
      ? `<script type="application/ld+json" data-portfolio-seo>${JSON.stringify(result.structuredData).replaceAll("<", "\\u003c")}</script>`
      : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  return cleanTemplate.replace(/<\/head>/i, () => `    ${tags}\n  </head>`);
}

const routes = Object.keys(config.pages);

if (!routes.includes("/")) {
  throw new Error("SEO homepage configuration missing");
}

for (const route of routes) {
  if (
    route !== "/" &&
    (!route.startsWith("/") ||
      route
        .slice(1)
        .split("/")
        .some((segment) => !/^[a-z0-9-]+$/.test(segment)))
  ) {
    throw new Error(`Invalid SEO route: ${route}`);
  }

  if (route === "/404") {
    throw new Error("The /404 route is reserved");
  }

  if (route.startsWith("/projects/") && !config.pages[route].application) {
    throw new Error(`Application metadata missing: ${route}`);
  }
}

const outputs = Object.fromEntries(
  routes.map((route) => [
    route,
    route === "/" ? "index.html" : `${route.slice(1)}.html`,
  ])
);

outputs["/404"] = "404.html";

for (const [route, filename] of Object.entries(outputs)) {
  const destination = path.join(DIST, filename);

  fs.mkdirSync(path.dirname(destination), { recursive: true });

  fs.writeFileSync(destination, render(route));

  console.log(`SEO | Generated ${filename}`);
}

const robots = ["User-agent: *", "Allow: /"];

if (origin) {
  robots.push("", `Sitemap: ${origin}/sitemap.xml`);

  const urls = Object.keys(config.pages).map(
    (route) => `  <url><loc>${escape(new URL(route, origin).href)}</loc></url>`
  );

  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      "</urlset>",
      "",
    ].join("\n")
  );

  console.log("SEO | Generated sitemap.xml");
} else {
  fs.rmSync(path.join(DIST, "sitemap.xml"), { force: true });

  console.log("SEO | Sitemap deferred");
}

fs.writeFileSync(path.join(DIST, "robots.txt"), robots.join("\n") + "\n");

console.log("SEO | Generated robots.txt");

console.log(`SEO | Indexing: ${origin ? "ENABLED" : "DISABLED"}`);
