import type { GalleryImage } from "../types/gallery";
export type { GalleryImage } from "../types/gallery";

const BASE = "/images/projects/gallery";

const widths = [480, 800, 1200, 1448];

function createImage(
  id: string,
  title: string,
  description: string,
  alt: string,
  height: number
): GalleryImage {
  return {
    id,
    title,
    description,
    alt,
    width: 1448,
    height,
    src: `${BASE}/${id}-1448.webp`,
    thumbnail: `${BASE}/${id}-240.webp`,
    srcSet: widths
      .map((width) => `${BASE}/${id}-${width}.webp ${width}w`)
      .join(", "),
  };
}

export const chillGallery: GalleryImage[] = [
  createImage(
    "01-home",
    "Home & Streaming Catalog",
    "A cinematic streaming interface with movie and series catalogs and personalized continue-watching content.",
    "CHILL home page with a cinematic hero banner, catalog navigation, and continue-watching cards.",
    1098
  ),

  createImage(
    "02-authentication",
    "User Authentication",
    "User authentication with username or email login, Google sign-in, and password recovery.",
    "CHILL login page showing username or email, password, and Google sign-in controls.",
    1083
  ),

  createImage(
    "03-catalog",
    "Catalog Search & Filtering",
    "Unified movie and series catalog with search and filtering controls.",
    "CHILL catalog search interface displaying matching movie results and filter controls.",
    1098
  ),

  createImage(
    "04-episodes",
    "Episode Selection & Watch Progress",
    "Episode navigation with individual playback progress indicators.",
    "CHILL series episode list displaying episode descriptions and watch progress bars.",
    1083
  ),

  createImage(
    "05-subscription",
    "Premium Subscription",
    "Subscription plan selection with premium membership options.",
    "CHILL subscription page showing Individual, Couple, and Family membership plans.",
    1098
  ),

  createImage(
    "06-admin",
    "Admin Content Management",
    "Administrative interface for managing movie content, including editing and deletion.",
    "CHILL administration page displaying movie cards with edit and delete controls.",
    1038
  ),
];
