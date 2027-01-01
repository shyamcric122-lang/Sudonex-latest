import authorsData from '@/data/authors.json';
import { getPage } from '@/lib/content';
import LASTMOD from '@/data/lastmod.json';

export interface Author {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  linkedin: string;
  twitter: string;
  photo: string;
  schema_type: string;
}

export const ORG = (authorsData as any).organization;
export const AUTHORS: Record<string, Author> = (authorsData as any).authors;

const BY_LAYER: Record<string, { author: string; reviewer: string }> = (authorsData as any).page_authors.by_layer;
const DEFAULT = (authorsData as any).page_authors._default;

export function authorsForPath(path: string): { author: Author; reviewer: Author; lastUpdated: string; published: string } {
  const page = getPage(path);
  const layer = page?.layer || 'top';
  const config = BY_LAYER[layer] || DEFAULT;
  const author = AUTHORS[config.author];
  const reviewer = AUTHORS[config.reviewer];
  // Real dates from data/lastmod.json: p = first published (git history), d = last content change.
  // Same source as the sitemap, so a redeploy never changes a page's dates.
  const lm = (LASTMOD as Record<string, { d: string; p?: string }>)[path];
  const lastUpdated = lm?.d ?? '2026-11-26';
  return { author, reviewer, published: lm?.p ?? lastUpdated, lastUpdated };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    ...ORG,
  };
}

export function personSchema(a: Author) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization', // using Organization since these are placeholder team profiles
    name: a.name,
    description: a.bio,
    url: a.linkedin,
    knowsAbout: a.credentials.split('·').map(s => s.trim()),
    sameAs: [a.linkedin, a.twitter].filter(Boolean),
  };
}
