import fs from 'fs';
import path from 'path';
import { parse } from 'smol-toml';
import type { I18nConfig } from '@/types/i18n';
import { parseMarkdownDocument } from './markdown';

export interface SiteConfig {
  site: {
    title: string;
    description: string;
    favicon: string;
  };
  author: {
    name: string;
    name_zh?: string;
    title: string;
    institution: string;
    avatar: string;
  };
  social: {
    email?: string;
    google_scholar?: string;
    orcid?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
    [key: string]: string | string[] | undefined;
  };
  features: {
    enable_one_page_mode?: boolean;
    visitor_map?: string;
  };
  navigation: Array<{
    title: string;
    emoji?: string;
    type: 'section' | 'page' | 'link';
    target: string;
    href: string;
  }>;
  i18n?: I18nConfig;
}

const DEFAULT_CONTENT_DIR = 'content';

function normalizeLocale(locale: string): string {
  return locale.trim().replace('_', '-').toLowerCase();
}

function readConfigFromPath(configPath: string): Partial<SiteConfig> | null {
  try {
    const fileContent = fs.readFileSync(configPath, 'utf-8');
    return (configPath.endsWith('.md') ? parseMarkdownDocument(fileContent).data : parse(fileContent)) as unknown as Partial<SiteConfig>;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

function mergeConfig(base: SiteConfig, localized?: Partial<SiteConfig> | null): SiteConfig {
  if (!localized) return base;

  return {
    ...base,
    site: {
      ...base.site,
      ...(localized.site || {}),
    },
    author: {
      ...base.author,
      ...(localized.author || {}),
    },
    social: {
      ...base.social,
      ...(localized.social || {}),
    },
    features: base.features,
    navigation: localized.navigation || base.navigation,
    // i18n is always sourced from the default site configuration.
    i18n: base.i18n,
  };
}

function getDefaultConfig(): SiteConfig {
  const directory = path.join(process.cwd(), DEFAULT_CONTENT_DIR);
  const parsed = readConfigFromPath(path.join(directory, 'config.md'))
    || readConfigFromPath(path.join(directory, 'config.toml'));

  if (!parsed) {
    throw new Error('Failed to load content/config.md');
  }

  return parsed as SiteConfig;
}

export function getConfig(locale?: string): SiteConfig {
  try {
    const baseConfig = getDefaultConfig();

    if (!locale) {
      return baseConfig;
    }

    const normalizedLocale = normalizeLocale(locale);
    const directory = path.join(process.cwd(), `${DEFAULT_CONTENT_DIR}_${normalizedLocale}`);
    const localizedConfig = readConfigFromPath(path.join(directory, 'config.md'))
      || readConfigFromPath(path.join(directory, 'config.toml'));

    return mergeConfig(baseConfig, localizedConfig);
  } catch (error) {
    console.error('Error loading config:', error);
    throw new Error('Failed to load configuration');
  }
}
