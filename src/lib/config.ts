import type { SiteConfig } from '@/types/site';
import { getStructuredContent } from './content';

/** The site has one English configuration, edited in Markdown. */
export function getConfig(): SiteConfig {
  return getStructuredContent<SiteConfig>('config.md');
}
