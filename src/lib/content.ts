import fs from 'fs';
import path from 'path';
import { parse } from 'smol-toml';
import type { LifePageConfig } from '@/types/page';
import { parseMarkdownDocument } from './markdown';
import { validateTravelPlaces } from './travel';

const DEFAULT_CONTENT_DIR = 'content';

function normalizeLocale(locale: string): string {
  return locale.trim().replace('_', '-').toLowerCase();
}

function getCandidateFilePaths(filename: string, locale?: string): string[] {
  const candidates: string[] = [];

  if (locale) {
    candidates.push(path.join(process.cwd(), `${DEFAULT_CONTENT_DIR}_${normalizeLocale(locale)}`, filename));
  }

  candidates.push(path.join(process.cwd(), DEFAULT_CONTENT_DIR, filename));

  return candidates;
}

function readFirstAvailableFile(filename: string, locale?: string): string {
  const candidates = getCandidateFilePaths(filename, locale);

  for (const filePath of candidates) {
    try {
      return fs.readFileSync(filePath, 'utf-8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        console.error(`Error loading file ${filePath}:`, error);
      }
    }
  }

  if (locale) {
    console.warn(`Missing localized file \"${filename}\" for locale \"${locale}\", and no fallback found in content/.`);
  } else {
    console.warn(`Missing file \"${filename}\" in content/.`);
  }

  return '';
}

export function getMarkdownContent(filename: string, locale?: string): string {
  return parseMarkdownDocument(readFirstAvailableFile(filename, locale)).content;
}

export function getBibtexContent(filename: string, locale?: string): string {
  if (filename.endsWith('.bib')) return readFirstAvailableFile(filename, locale);

  const directory = getCandidateFilePaths(filename, locale).find((candidate) => fs.existsSync(candidate));
  if (!directory) throw new Error(`Missing publications folder: ${filename}`);
  return fs.readdirSync(directory).filter((file) => file.endsWith('.md')).sort().map((file) => {
    const { data, content } = parseMarkdownDocument(fs.readFileSync(path.join(directory, file), 'utf-8'));
    const { id, entry_type, ...fields } = data;
    if (!id || !fields.title || !fields.author || !fields.year) {
      throw new Error(`Publication ${file} needs id, title, author, and year.`);
    }
    if (content.trim()) fields.description = content.trim();
    const tags = Object.entries(fields).map(([key, value]) => `  ${key} = {${String(value)}}`).join(',\n');
    return `@${entry_type || 'misc'}{${id},\n${tags}\n}`;
  }).join('\n\n');
}

export function getStructuredContent<T>(filename: string, locale?: string): T | null {
  const content = readFirstAvailableFile(filename, locale);
  if (!content) {
    return null;
  }

  try {
    if (filename.endsWith('.md')) {
      const document = parseMarkdownDocument(content);
      if (document.content.trim()) document.data.description = document.content.trim();
      return document.data as T;
    }
    return parse(content) as unknown as T;
  } catch (error) {
    throw new Error(`Error parsing content file ${filename}`, { cause: error });
  }
}

export function getPageConfig<T = unknown>(pageName: string, locale?: string): T | null {
  for (const directory of getCandidateFilePaths('', locale)) {
    for (const extension of ['md', 'toml']) {
      if (fs.existsSync(path.join(directory, `${pageName}.${extension}`))) {
        return getStructuredContent<T>(`${pageName}.${extension}`, locale);
      }
    }
  }
  return null;
}

export function getLifePageContent(config: LifePageConfig, locale?: string): LifePageConfig {
  return {
    ...config,
    description: config.description_source
      ? getMarkdownContent(config.description_source, locale)
      : config.description,
    albums: config.albums.map((album) => {
      const document = album.source ? getStructuredContent<LifePageConfig['albums'][number]>(album.source, locale) : null;
      const merged = {
        ...album,
        ...document,
        description: document?.description ?? (album.description_source
          ? getMarkdownContent(album.description_source, locale)
          : album.description),
      };
      return merged.map
        ? { ...merged, map: { places: validateTravelPlaces(merged.map.places) } }
        : merged;
    }),
  };
}
