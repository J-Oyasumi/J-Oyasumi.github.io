import type { SiteConfig } from './site';
import type { Publication } from './publication';
import type { EducationItem } from '@/components/home/Education';
import type { ExperienceItem } from '@/components/home/Experience';
import type { MiscItem } from '@/components/home/Misc';
import type { NewsItem } from '@/components/home/News';

export interface HomeSection {
  id: string;
  type: 'markdown' | 'publications' | 'list' | 'experience' | 'education' | 'misc';
  title?: string;
  source?: string;
  filter?: 'selected';
  limit?: number;
  content?: string;
  publications?: Publication[];
  items?: NewsItem[];
  experienceItems?: ExperienceItem[];
  educationItems?: EducationItem[];
  miscItems?: MiscItem[];
}

export interface AboutConfig {
  profile: { research_interests?: string[]; callout?: string };
  sections: HomeSection[];
}

export interface HomePageData {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  visitorMap?: string;
  researchInterests?: string[];
  callout?: string;
  sections: HomeSection[];
}
