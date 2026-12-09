export interface ApplicationMetadata {
  name: string;
  category: string;
  operatingSystem: string;
  applicationUrl: string;
}

export interface Metadata {
  title: string;
  description: string;
  image?: string;
  application?: ApplicationMetadata;
}

export interface SeoConfig {
  name: string;
  role: string;
  language: string;
  locale: string;
  sameAs: string[];
  pages: Record<string, Metadata>;
  notFound: Metadata;
}

export interface SeoResult {
  title: string;
  language: string;
  canonical?: string;
  names: Record<string, string | undefined>;
  properties: Record<string, string | undefined>;
  structuredData: Record<string, unknown> | null;
}

export function normalizePath(path: string): string;

export function getSeo(
  config: SeoConfig,
  pathname: string,
  origin?: string
): SeoResult;
