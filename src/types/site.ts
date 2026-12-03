export interface SiteConfig {
  site: { title: string; description: string; favicon: string };
  author: { name: string; name_zh?: string; institution: string; avatar: string };
  social: {
    email?: string;
    google_scholar?: string;
    orcid?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
  features: { visitor_map?: string };
  navigation: Array<{
    title: string;
    emoji?: string;
    type: 'page' | 'link';
    target: string;
    href: string;
  }>;
}
