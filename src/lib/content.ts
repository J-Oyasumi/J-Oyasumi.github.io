import fs from 'node:fs';
import path from 'node:path';
import type { LifePageConfig } from '@/types/page';
import { parseMarkdownDocument } from './markdown';
import { validateTravelPlaces } from './travel';

export function getContentDocument(filename: string) {
  const file = path.join(process.cwd(), 'content', filename);
  return parseMarkdownDocument(fs.readFileSync(file, 'utf-8'));
}

export function getMarkdownContent(filename: string): string {
  return getContentDocument(filename).content;
}

/** Frontmatter holds structured fields; optional body text is the description. */
export function getStructuredContent<T>(filename: string): T {
  const { data, content } = getContentDocument(filename);
  return { ...data, ...(content.trim() ? { description: content.trim() } : {}) } as T;
}

export function getPageConfig<T>(pageName: string): T | null {
  if (!fs.existsSync(path.join(process.cwd(), 'content', `${pageName}.md`))) return null;
  return getStructuredContent<T>(`${pageName}.md`);
}

export function getLifePageContent(config: LifePageConfig): LifePageConfig {
  return {
    ...config,
    albums: config.albums.map((album) => {
      const document = album.source
        ? getStructuredContent<LifePageConfig['albums'][number]>(album.source)
        : {};
      const merged = { ...album, ...document };
      return merged.map
        ? { ...merged, map: { places: validateTravelPlaces(merged.map.places) } }
        : merged;
    }),
  };
}
