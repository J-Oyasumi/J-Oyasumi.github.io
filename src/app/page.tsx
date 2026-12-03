import { getConfig } from '@/lib/config';
import { getMarkdownContent, getStructuredContent, getPageConfig } from '@/lib/content';
import { getPublications } from '@/lib/publications';
import HomePage from '@/components/home/HomePage';
import type { AboutConfig, HomeSection } from '@/types/home';
import type { EducationItem } from '@/components/home/Education';
import type { ExperienceItem } from '@/components/home/Experience';
import type { MiscItem } from '@/components/home/Misc';
import type { NewsItem } from '@/components/home/News';

function loadSections(sections: HomeSection[]): HomeSection[] {
  return sections.map((section) => {
    switch (section.type) {
      case 'markdown':
        return { ...section, content: section.source ? getMarkdownContent(section.source) : '' };
      case 'publications': {
        const papers = getPublications();
        const selected = section.filter === 'selected' ? papers.filter((paper) => paper.selected) : papers;
        return { ...section, publications: selected.slice(0, section.limit ?? 5) };
      }
      case 'list':
        return { ...section, items: section.source ? getStructuredContent<{ news: NewsItem[] }>(section.source).news : [] };
      case 'experience':
        return { ...section, experienceItems: section.source ? getStructuredContent<{ experience: ExperienceItem[] }>(section.source).experience : [] };
      case 'education':
        return { ...section, educationItems: section.source ? getStructuredContent<{ education: EducationItem[] }>(section.source).education : [] };
      case 'misc':
        return { ...section, miscItems: section.source ? getStructuredContent<{ misc: MiscItem[] }>(section.source).misc : [] };
    }
  });
}

export default function Home() {
  const config = getConfig();
  const about = getPageConfig<AboutConfig>('about');
  if (!about) throw new Error('Missing content/about.md');
  return <HomePage data={{
    author: config.author,
    social: config.social,
    visitorMap: config.features.visitor_map,
    researchInterests: about.profile.research_interests,
    callout: about.profile.callout,
    sections: loadSections(about.sections),
  }} />;
}
